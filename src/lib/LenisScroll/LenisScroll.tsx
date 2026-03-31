"use client";

import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
    ReactNode,
} from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";

type LenisInstance = Lenis | null;

const LenisContext = createContext<LenisInstance>(null);

export const useLenis = (): LenisInstance => {
    return useContext(LenisContext);
};

interface LenisScrollProps {
    children: ReactNode;
}

const LenisScroll: React.FC<LenisScrollProps> = ({ children }) => {
    const [lenis, setLenis] = useState<LenisInstance>(null);
    const lenisRef = useRef<LenisInstance>(null);
    const rafRef = useRef<number | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const lenisInstance = new Lenis({
            duration: 1,
            lerp: 0.075,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",          // instead of `direction`
            gestureOrientation: "vertical",   // instead of `gestureDirection`
            smoothWheel: true,                // replaces `smooth`
            syncTouch: false,                 // replaces `smoothTouch`
            wheelMultiplier: 1,             // replaces `mouseMultiplier`
            touchMultiplier: 1,
            infinite: false,
        });

        requestAnimationFrame(() => {
            setLenis(lenisInstance);
        });
        lenisRef.current = lenisInstance;

        const raf = (time: number) => {
            lenisInstance.raf(time);
            rafRef.current = requestAnimationFrame(raf);
        };

        rafRef.current = requestAnimationFrame(raf);

        return () => {
            if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
            lenisInstance.destroy();
        };
    }, []);

    useEffect(() => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
            lenisRef.current.start();
        }
    }, [pathname]);

    return (
        <LenisContext.Provider value={lenis}>
            {children}
        </LenisContext.Provider>
    );
};

export default LenisScroll;

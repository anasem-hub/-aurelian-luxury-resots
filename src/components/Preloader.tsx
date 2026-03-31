"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";

function getCenter() {
  if (typeof window === "undefined") return { x: 0, y: 0 };
  return {
    x: window.innerWidth / 2 - 16,
    y: window.innerHeight / 2 - 16,
  };
}

export function Preloader() {
  const [phase, setPhase] = useState(0);
  const [removed, setRemoved] = useState(false);
  const center = useMemo(() => getCenter(), []);
  const [navPos, setNavPos] = useState({ x: 32, y: 22 });

  useEffect(() => {
    // Measure navbar logo position after its entrance animation settles
    const timer = setTimeout(() => {
      const target = document.querySelector("[data-preloader-target]");
      if (target) {
        const rect = target.getBoundingClientRect();
        setNavPos({ x: rect.left, y: rect.top });
      }
    }, 700);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timers = [
      setTimeout(() => setPhase(1), 150),
      setTimeout(() => setPhase(2), 1550),
      setTimeout(() => {
        setRemoved(true);
        document.body.style.overflow = "";
      }, 3000),
    ];

    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`fixed inset-0 z-[60] ${phase >= 2 ? "pointer-events-none" : ""}`}
    >
      {/* White overlay */}
      <motion.div
        className="absolute inset-0 bg-white"
        animate={phase >= 2 ? { y: "-100%" } : { y: "0%" }}
        transition={
          phase >= 2
            ? { duration: 1.0, ease: [0.76, 0, 0.24, 1], delay: 0.15 }
            : { duration: 0 }
        }
      />

      {/* Logo circle */}
      <motion.div
        className="absolute top-0 left-0 flex h-8 w-8 items-center justify-center rounded-full bg-gold"
        initial={{
          x: center.x,
          y: center.y,
          scale: 3,
          opacity: 0,
          rotate: 0,
        }}
        animate={
          phase === 1
            ? {
                x: center.x,
                y: center.y,
                scale: 3,
                opacity: 1,
                rotate: 360,
              }
            : phase >= 2
            ? {
                x: navPos.x,
                y: navPos.y,
                scale: 1,
                opacity: 0,
                rotate: 360,
              }
            : {
                x: center.x,
                y: center.y,
                scale: 3,
                opacity: 0,
                rotate: 0,
              }
        }
        transition={
          phase === 1
            ? {
                opacity: { duration: 0.3, ease: "easeOut" },
                rotate: { duration: 1.3, ease: [0.25, 0.1, 0.25, 1] },
              }
            : phase >= 2
            ? {
                x: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
                y: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
                scale: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
                opacity: { duration: 0.4, delay: 0.7, ease: "easeOut" },
              }
            : {}
        }
      >
        <span className="font-serif text-xs font-bold text-white">A</span>
      </motion.div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image, { type ImageProps } from "next/image";

interface ParallaxImageProps extends ImageProps {
  parallaxSpeed?: number;
}

export function ParallaxImage({
  parallaxSpeed = 30,
  className = "",
  alt,
  ...props
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-parallaxSpeed, parallaxSpeed]
  );

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="absolute -bottom-[10%] -top-[10%] left-0 right-0"
    >
      <Image alt={alt} {...props} className={className} />
    </motion.div>
  );
}

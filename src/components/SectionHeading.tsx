"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
  light?: boolean;
}

export function SectionHeading({
  subtitle,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="mx-auto mb-16 max-w-2xl text-center"
    >
      <span
        className={`font-sans text-xs font-medium uppercase tracking-[0.3em] ${
          light ? "text-gold-light" : "text-gold"
        }`}
      >
        {subtitle}
      </span>
      <h2
        className={`mt-4 font-serif text-4xl font-light leading-tight md:text-5xl ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 font-sans text-base leading-relaxed ${
            light ? "text-white/70" : "text-stone"
          }`}
        >
          {description}
        </p>
      )}
      <div
        className={`mx-auto mt-8 h-px w-16 ${
          light ? "bg-gold-light/40" : "bg-gold/40"
        }`}
      />
    </motion.div>
  );
}

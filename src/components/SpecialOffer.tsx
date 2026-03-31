"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { specialOffer } from "@/data/resort";

export function SpecialOffer() {
  return (
    <section id="offers" className="relative overflow-hidden py-28 md:py-36 ">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/video/banner.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-warm-black/30" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <span className="font-sans text-xs font-medium uppercase tracking-[0.3em] text-gold-light">
            Limited Invitation
          </span>
          <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-white md:text-5xl">
            {specialOffer.title}
          </h2>
          <p className="mt-6 font-sans text-base leading-relaxed text-white/70">
            {specialOffer.description}
          </p>
          <p className="mt-4 font-sans text-sm text-gold-light">
            {specialOffer.discount} · Valid through{" "}
            {specialOffer.validUntil}
          </p>

          <a
            href="#booking"
            className="
              relative inline-block mt-10 px-12 py-4 rounded-full
              border border-gold text-warm-black
              font-sans text-xs font-medium uppercase tracking-[0.2em]
              overflow-hidden group
            "
          >
            <span className="relative z-10">Claim This Offer</span>

            {/* Base background */}
            <span className="absolute inset-0 bg-gold z-0"></span>

            {/* Moving gradient layer */}
            <span
              className="
                absolute inset-0 z-0
                bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.4),transparent)]
                translate-x-[-100%]
                group-hover:translate-x-[100%]
                transition-transform duration-700 ease-in-out
              "
            ></span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

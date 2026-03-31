"use client";

import { motion } from "framer-motion";
import { ParallaxImage } from "./ParallaxImage";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { experiences } from "@/data/resort";

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
      />
    </svg>
  );
}

export function Experiences() {
  const cards = experiences.slice(0, 3);

  return (
    <section id="experiences" className="bg-ivory py-15 md:py-25 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header: Title left, Description + Button right */}
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="font-serif text-4xl font-light leading-tight md:text-5xl"
          >
            Our services
          </motion.h2>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p className="font-sans text-base leading-relaxed text-stone">
              We provide a full range of real estate services to help you find,
              buy, sell, or rent your perfect property.
            </p>
            <p className="mt-3 font-sans text-sm leading-relaxed text-stone/70">
              From personalized property search and expert consultations to legal
              support and investment advice — our team ensures a smooth and
              transparent experience at every step.
            </p>
              <a
                href="#experiences"
                className="
                  relative mt-6 inline-flex items-center px-7 py-3
                  rounded-full bg-charcoal text-white
                  font-sans text-sm font-medium
                  overflow-hidden group
                "
              >
                <span className="relative z-10">View all</span>

                {/* Base */}
                <span className="absolute inset-0 bg-charcoal z-0"></span>

                {/* Soft light shimmer */}
                <span
                  className="
                    absolute inset-0 z-0
                    bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.25),transparent)]
                    translate-x-[-100%]
                    group-hover:translate-x-[100%]
                    transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]
                  "
                />
              </a>
          </motion.div>
        </div>

        {/* 3 Service Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {cards.map((exp) => (
            <motion.article
              key={exp.id}
              variants={fadeUp}
              className="group relative flex min-h-110 flex-col justify-end overflow-hidden rounded-3xl md:min-h-120 cursor-pointer"
            >
              <ParallaxImage
                src={exp.image}
                alt={exp.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-warm-black/80 via-warm-black/30 to-transparent" />
              <div className="relative z-10 p-7">
                <h3 className="font-serif text-2xl font-bold text-white md:text-3xl">
                  {exp.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">
                  {exp.description}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-4 py-1.5 font-sans text-xs text-white/80 backdrop-blur-sm">
                    {exp.category}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-white transition-transform duration-300 group-hover:scale-110">
                    <ArrowIcon className="h-4 w-4 transition-transform ease-in-out duration-300 group-hover:rotate-45" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

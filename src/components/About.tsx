"use client";

import { motion } from "framer-motion";
import { ParallaxImage } from "./ParallaxImage";
import { fadeUp, slideInLeft, slideInRight, staggerContainer } from "@/lib/animations";

const stats = [
  { value: "511", label: "Completed deals" },
  { value: "192", label: "Cities around the USA" },
  { value: "+1,2k", label: "Satisfied customers" },
  { value: "15", label: "Years of experience" },
];

export function About() {
  return (
    <section id="about" className="bg-ivory pt-28 pb-20 sm:pt-32 md:pb-28 md:pt-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top row: Text left + Stats right */}
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left — Heading + Description + Button */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h2 className="font-serif text-4xl font-light leading-tight md:text-5xl">
              About us
            </h2>
            <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-stone">
              Our experienced team of specialists is ready to provide you with
              comprehensive support at all stages of the transaction.
            </p>
            <a
              href="#booking"
              className="
                relative mt-8 inline-flex items-center
                px-7 py-3 rounded-full
                border border-charcoal/20
                text-charcoal font-sans text-sm font-medium
                overflow-hidden group
                transition-all duration-300
                hover:border-charcoal hover:text-white
              "
            >
              <span className="relative z-10">Explore more</span>

              {/* Hover fill */}
              <span
                className="
                  absolute inset-0 z-0
                  bg-charcoal
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity duration-300
                "
              />

              {/* Shimmer sweep */}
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

          {/* Right — 2x2 Stats Grid */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 gap-x-12 gap-y-10"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <span className="font-serif text-4xl font-bold text-charcoal md:text-5xl">
                  {stat.value}
                </span>
                <p className="mt-2 font-sans text-sm leading-snug text-stone">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom — 4 staggered-height images */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-6 grid grid-cols-2 items-end md:mt-10 md:grid-cols-4"
        >
          {[
            {
              src: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
              alt: "Overwater villas at sunrise",
              height: "h-66 md:h-78",
            },
            {
              src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
              alt: "Infinity pool overlooking the ocean",
              height: " h-86 md:h-100",
            },
            {
              src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
              alt: "Tropical jungle pathway to villa",
              height: "h-72 md:h-86",
            },
            {
              src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
              alt: "Beachfront resort with palm trees",
              height: "h-66 md:h-78",
            },
          ].map((img, index) => (
            <motion.div
              key={img.alt}
              variants={fadeUp}
              className={`relative ${img.height} overflow-hidden ${
                index === 0
                  ? "rounded-tl-2xl rounded-bl-2xl"
                  : index === 3
                    ? "rounded-tr-2xl rounded-br-2xl"
                    : ""
              }`}
            >
              <ParallaxImage
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

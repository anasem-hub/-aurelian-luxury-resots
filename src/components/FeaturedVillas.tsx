"use client";

import { motion } from "framer-motion";
import { ParallaxImage } from "./ParallaxImage";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { villas } from "@/data/resort";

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

export function FeaturedVillas() {
  return (
    <section id="villas" className="bg-ivory py-15 md:py-25 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header row */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h2 className="font-serif text-4xl font-light leading-tight md:text-5xl">
              Top Offers
            </h2>
            <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-stone">
              We offer professional services in buying and selling residential
              and commercial real estate.
            </p>
          </motion.div>

          <motion.a
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            href="#villas"
            className="
              relative shrink-0 inline-flex items-center
              px-6 py-2.5 rounded-full
              border border-charcoal/20
              text-charcoal font-sans text-sm font-medium
              overflow-hidden group
              transition-all duration-300
              hover:border-charcoal hover:text-white
            "
          >
            <span className="relative z-10">View all properties</span>

            {/* Hover fill background */}
            <span
              className="
                absolute inset-0 z-0
                bg-charcoal
                opacity-0
                group-hover:opacity-100
                transition-opacity duration-300
              "
            />

            {/* Shimmer layer */}
            <span
              className="
                absolute inset-0 z-0
                bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.25),transparent)]
                translate-x-[-100%]
                group-hover:translate-x-[100%]
                transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]
              "
            />
          </motion.a>
        </div>

        {/* Villa Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {villas.map((villa) => (
            <motion.article
              key={villa.id}
              variants={fadeUp}
              className="group"
            >
              {/* Image */}
              <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
                <ParallaxImage
                  src={villa.image}
                  alt={villa.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="300px"
                />
              </div>

              {/* Details */}
              <div className="mt-4">
                <p className="font-sans text-xs text-stone">
                  {villa.size} · {villa.name.toLowerCase()}
                </p>

                {/* Feature pills */}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {villa.features.slice(0, 2).map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-charcoal/10 px-3 py-1 font-sans text-[10px] text-charcoal/50"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Price + Arrow */}
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-serif text-xl font-bold text-charcoal">
                    {villa.price}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-charcoal text-white transition-transform duration-300 group-hover:scale-110">
                    <ArrowIcon className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom divider */}
        <div className="mx-auto mt-16 h-px w-full bg-charcoal/10" />
      </div>
    </section>
  );
}

"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { SectionHeading } from "./SectionHeading";
import { testimonials } from "@/data/resort";

function StarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-gold"
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const testimonial = testimonials[current];

  return (
    <section
      id="testimonials"
      className="bg-ivory py-28 md:py-36 overflow-hidden"
      aria-label="Guest testimonials"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          subtitle="Guest Voices"
          title="Stories from Those Who Stayed"
        />

        <div className="relative mx-auto max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-center"
            >
              {/* Stars */}
              <div
                className="mb-8 flex items-center justify-center gap-1"
                aria-label={`${testimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>

              {/* Quote */}
              <p className="font-serif text-xl font-light italic leading-relaxed text-charcoal md:text-2xl">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Attribution */}
              <footer className="mt-8">
                <cite className="not-italic">
                  <span className="block font-sans text-sm font-medium tracking-wide text-charcoal">
                    {testimonial.name}
                  </span>
                  <span className="mt-1 block font-sans text-xs text-stone">
                    {testimonial.location}
                  </span>
                  <span className="mt-1 block font-sans text-[10px] uppercase tracking-[0.2em] text-gold">
                    {testimonial.stayType}
                  </span>
                </cite>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          {/* Navigation */}
          <div className="mt-12 flex items-center justify-center gap-6">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 rounded-full cursor-pointer items-center justify-center border border-gold/30 text-gold transition-colors hover:border-gold hover:bg-gold hover:text-warm-black"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-2" role="tablist">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  role="tab"
                  aria-selected={index === current}
                  aria-label={`Testimonial ${index + 1}`}
                  className={`h-1.5 transition-all duration-300 ${
                    index === current
                      ? "w-8 rounded-full bg-gold"
                      : "w-1.5 rounded-full bg-gold/30 hover:bg-gold/50"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 rounded-full cursor-pointer items-center justify-center border border-gold/30 text-gold transition-colors hover:border-gold hover:bg-gold hover:text-warm-black"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

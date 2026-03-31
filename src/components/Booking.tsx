"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { SectionHeading } from "./SectionHeading";
import { villas } from "@/data/resort";

export function Booking() {
  return (
    <section id="booking" className="bg-ivory py-28 md:py-36 overflow-hidden">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          subtitle="Reservations"
          title="Begin Your Journey"
          description="Complete the form below and our reservations team will craft a bespoke itinerary tailored to your vision."
        />

        <motion.form
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Name Row */}
          <div className="grid gap-6 sm:grid-cols-2">
            <motion.div variants={fadeUp}>
              <label
                htmlFor="firstName"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                required
                className="w-full border border-gold/20 bg-white px-4 py-3.5 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-stone/40 focus:border-gold"
                placeholder="Your first name"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <label
                htmlFor="lastName"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                required
                className="w-full border border-gold/20 bg-white px-4 py-3.5 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-stone/40 focus:border-gold"
                placeholder="Your last name"
              />
            </motion.div>
          </div>

          {/* Email */}
          <motion.div variants={fadeUp}>
            <label
              htmlFor="email"
              className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full border border-gold/20 bg-white px-4 py-3.5 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-stone/40 focus:border-gold"
              placeholder="your@email.com"
            />
          </motion.div>

          {/* Date Row */}
          <div className="grid gap-6 sm:grid-cols-2">
            <motion.div variants={fadeUp}>
              <label
                htmlFor="checkIn"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Check-in Date
              </label>
              <input
                id="checkIn"
                type="date"
                required
                className="w-full border border-gold/20 bg-white px-4 py-3.5 font-sans text-sm text-charcoal outline-none transition-colors focus:border-gold"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <label
                htmlFor="checkOut"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Check-out Date
              </label>
              <input
                id="checkOut"
                type="date"
                required
                className="w-full border border-gold/20 bg-white px-4 py-3.5 font-sans text-sm text-charcoal outline-none transition-colors focus:border-gold"
              />
            </motion.div>
          </div>

          {/* Villa & Guests Row */}
          <div className="grid gap-6 sm:grid-cols-2">
            <motion.div variants={fadeUp}>
              <label
                htmlFor="villa"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Preferred Villa
              </label>
              <select
                id="villa"
                className="w-full border border-gold/20 bg-white px-4 py-3.5 font-sans text-sm text-charcoal outline-none transition-colors focus:border-gold"
              >
                <option value="">Select a villa</option>
                {villas.map((villa) => (
                  <option key={villa.id} value={villa.id}>
                    {villa.name}
                  </option>
                ))}
              </select>
            </motion.div>
            <motion.div variants={fadeUp}>
              <label
                htmlFor="guests"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Number of Guests
              </label>
              <select
                id="guests"
                className="w-full border border-gold/20 bg-white px-4 py-3.5 font-sans text-sm text-charcoal outline-none transition-colors focus:border-gold"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </motion.div>
          </div>

          {/* Special Requests */}
          <motion.div variants={fadeUp}>
            <label
              htmlFor="requests"
              className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
            >
              Special Requests
            </label>
            <textarea
              id="requests"
              rows={4}
              className="w-full resize-none border border-gold/20 bg-white px-4 py-3.5 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-stone/40 focus:border-gold"
              placeholder="Anniversaries, dietary preferences, arrival transfers..."
            />
          </motion.div>

          {/* Submit */}
          <motion.div variants={fadeUp} className="pt-4 text-center">
            <button
              type="submit"
              className="
                relative inline-block px-14 py-4 cursor-pointer
                border border-gold rounded-full
                font-sans text-xs font-medium uppercase tracking-[0.2em]
                text-warm-black overflow-hidden group
              "
            >
              <span className="relative z-10">Request Reservation</span>

              {/* Base background */}
              <span className="absolute inset-0 bg-gold z-0"></span>

              {/* Moving shimmer */}
              <span
                className="
                  absolute inset-0 z-0
                  bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.45),transparent)]
                  translate-x-[-100%]
                  group-hover:translate-x-[100%]
                  transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)]
                "
              />
            </button>
            <p className="mt-4 font-sans text-xs text-stone">
              Our team responds within 24 hours. No commitment required.
            </p>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
}

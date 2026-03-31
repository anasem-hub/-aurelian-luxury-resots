"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeUp } from "@/lib/animations";
import { BookingWidget } from "./BookingWidget";

export function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-140">
      {/* Full-screen background image */}
      <Image
        // src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&q=85"
        src="/images/banner.webp"
        alt="Aerial view of turquoise lagoon and pristine beach"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Gradient overlays */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-warm-black/55 via-warm-black/20 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-warm-black/50 via-transparent to-warm-black/10" />

      {/* Heading — top-left within container */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-32 sm:px-8 sm:pt-36 md:pt-40">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="max-w-sm font-serif text-4xl font-bold leading-[1.08] text-white sm:max-w-md sm:text-5xl md:max-w-lg md:text-6xl lg:max-w-xl lg:text-7xl"
        >
          Find Your Perfect
          <br />
          Place to Unwind
        </motion.h1>
      </div>

      {/* Booking Search Bar — overlapping bottom edge */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4 }}
        className="absolute inset-x-0 bottom-20 z-20 translate-y-1/2"
      >
        <div className="">
          <BookingWidget />
        </div>
      </motion.div>
    </section>
  );
}

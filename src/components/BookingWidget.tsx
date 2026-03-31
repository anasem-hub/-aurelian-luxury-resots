"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

/* ------------------------------------------------------------------ */
/*  Inline SVG icon components                                         */
/* ------------------------------------------------------------------ */

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="4" width="14" height="14" rx="1.5" />
      <line x1="3" y1="8.5" x2="17" y2="8.5" />
      <line x1="7" y1="2" x2="7" y2="5.5" />
      <line x1="13" y1="2" x2="13" y2="5.5" />
    </svg>
  );
}

function GuestsIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="10" cy="6.5" r="3" />
      <path d="M3.5 18c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="3" y1="9" x2="15" y2="9" />
      <polyline points="10 4 15 9 10 14" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polyline points="4 6 8 10 12 6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  BookingWidget                                                      */
/* ------------------------------------------------------------------ */

export function BookingWidget() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  function validate(): boolean {
    const newErrors: Record<string, string> = {};

    if (!checkIn) {
      newErrors.checkIn = "Please select a check-in date";
    } else if (checkIn < today) {
      newErrors.checkIn = "Check-in must be today or later";
    }

    if (!checkOut) {
      newErrors.checkOut = "Please select a check-out date";
    } else if (checkIn && checkOut <= checkIn) {
      newErrors.checkOut = "Check-out must be after check-in";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;

    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
  }

  return (
    <div className="relative z-20 mx-auto -mt-16 max-w-6xl px-4 sm:px-6 lg:-mt-20">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        className={
          "relative overflow-hidden lg:rounded-full rounded-2xl " +
          "bg-white backdrop-blur-xl " +
          "shadow-2xl shadow-warm-black/12 " +
          "ring-1 ring-gold/5"
        }
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-light/50 to-transparent"
          aria-hidden="true"
        />

        {/* Success message */}
        {success && (
          <div className="absolute inset-0 z-30 flex items-center justify-center rounded-2xl bg-white/95 lg:rounded-full">
            <p className="font-serif text-lg tracking-wide text-charcoal">
              Availability confirmed — our team will be in touch shortly.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 items-stretch sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
          {/* ---- Check-in ---- */}
          <div className="group relative px-7 py-6 transition-colors duration-300 hover:bg-gold/4">
            <div
              className="pointer-events-none absolute right-0 top-1/2 hidden h-10 w-px -translate-y-1/2 bg-linear-to-b from-transparent via-gold/25 to-transparent lg:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-linear-to-r from-transparent via-gold/20 to-transparent sm:hidden"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-0 right-0 top-0 hidden w-px bg-linear-to-b from-transparent via-gold/20 to-transparent sm:block lg:hidden"
              aria-hidden="true"
            />

            <label className="mb-2 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-stone">
              <CalendarIcon className="h-3.5 w-3.5 text-gold-dark/70" />
              Check-in
            </label>
            <input
              type="date"
              value={checkIn}
              min={today}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setErrors((prev) => {
                  const next = { ...prev };
                  delete next.checkIn;
                  return next;
                });
              }}
              className={`w-full cursor-pointer bg-transparent font-serif text-lg tracking-wide text-charcoal outline-none transition-colors duration-200 placeholder:text-stone/40 focus:text-warm-black ${errors.checkIn ? "text-red-700" : ""}`}
            />
            {errors.checkIn && (
              <p className="mt-1 font-sans text-[11px] text-red-600">{errors.checkIn}</p>
            )}
          </div>

          {/* ---- Check-out ---- */}
          <div className="group relative px-7 py-6 transition-colors duration-300 hover:bg-gold/4">
            <div
              className="pointer-events-none absolute right-0 top-1/2 hidden h-10 w-px -translate-y-1/2 bg-linear-to-b from-transparent via-gold/25 to-transparent lg:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-linear-to-r from-transparent via-gold/20 to-transparent lg:hidden"
              aria-hidden="true"
            />

            <label className="mb-2 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-stone">
              <CalendarIcon className="h-3.5 w-3.5 text-gold-dark/70" />
              Check-out
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn || today}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setErrors((prev) => {
                  const next = { ...prev };
                  delete next.checkOut;
                  return next;
                });
              }}
              className={`w-full cursor-pointer bg-transparent font-serif text-lg tracking-wide text-charcoal outline-none transition-colors duration-200 placeholder:text-stone/40 focus:text-warm-black ${errors.checkOut ? "text-red-700" : ""}`}
            />
            {errors.checkOut && (
              <p className="mt-1 font-sans text-[11px] text-red-600">{errors.checkOut}</p>
            )}
          </div>

          {/* ---- Guests ---- */}
          <div className="group relative px-7 py-6 transition-colors duration-300 hover:bg-gold/4">
            <div
              className="pointer-events-none absolute right-0 top-1/2 hidden h-10 w-px -translate-y-1/2 bg-linear-to-b from-transparent via-gold/25 to-transparent lg:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-6 bottom-0 h-px bg-linear-to-r from-transparent via-gold/20 to-transparent sm:hidden"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-0 right-0 top-0 hidden w-px bg-linear-to-b from-transparent via-gold/20 to-transparent sm:block lg:hidden"
              aria-hidden="true"
            />

            <label className="mb-2 flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-stone">
              <GuestsIcon className="h-3.5 w-3.5 text-gold-dark/70" />
              Guests
            </label>
            <div className="relative">
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full cursor-pointer appearance-none bg-transparent pr-7 font-serif text-lg tracking-wide text-charcoal outline-none transition-colors duration-200 focus:text-warm-black"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
              </select>
              <ChevronDownIcon className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-stone/60" />
            </div>
          </div>

          {/* ---- CTA ---- */}
          <div className="flex items-stretch px-5 py-5 sm:col-span-2 lg:col-span-1 lg:py-0">
            <button
              type="button"
              onClick={handleSubmit}
              className={
                "group/btn relative cursor-pointer flex w-full items-center justify-center gap-2.5 overflow-hidden " +
                "rounded-full border border-gold bg-gold " +
                "px-10 py-4 lg:my-4 lg:px-9 " +
                "font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-warm-black " +
                "transition-all duration-500 ease-out " +
                "hover:border-gold-dark hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/15 " +
                "active:scale-[0.98]"
              }
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover/btn:translate-x-full" />
              <span className="relative whitespace-nowrap">Check Availability</span>
              <ArrowIcon className="relative h-4 w-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

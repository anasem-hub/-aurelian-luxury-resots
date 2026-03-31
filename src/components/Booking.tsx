"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { SectionHeading } from "./SectionHeading";
import { villas } from "@/data/resort";

interface BookingForm {
  firstName: string;
  lastName: string;
  email: string;
  checkIn: string;
  checkOut: string;
  villa: string;
  guests: string;
  requests: string;
}

const initialForm: BookingForm = {
  firstName: "",
  lastName: "",
  email: "",
  checkIn: "",
  checkOut: "",
  villa: "",
  guests: "1",
  requests: "",
};

export function Booking() {
  const [form, setForm] = useState<BookingForm>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingForm, string>>>({});
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  function updateField(field: keyof BookingForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function validate(): boolean {
    const newErrors: Partial<Record<keyof BookingForm, string>> = {};

    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!form.checkIn) {
      newErrors.checkIn = "Check-in date is required";
    } else if (form.checkIn < today) {
      newErrors.checkIn = "Check-in must be today or later";
    }

    if (!form.checkOut) {
      newErrors.checkOut = "Check-out date is required";
    } else if (form.checkIn && form.checkOut <= form.checkIn) {
      newErrors.checkOut = "Check-out must be after check-in";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSuccess(true);
    setForm(initialForm);
    setTimeout(() => setSuccess(false), 5000);
  }

  const inputBase =
    "w-full border bg-white px-4 py-3.5 font-sans text-sm text-charcoal outline-none transition-colors placeholder:text-stone/40 focus:border-gold";
  const inputNormal = `${inputBase} border-gold/20`;
  const inputError = `${inputBase} border-red-400`;

  return (
    <section id="booking" className="bg-ivory py-28 md:py-36 overflow-hidden">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          subtitle="Reservations"
          title="Begin Your Journey"
          description="Complete the form below and our reservations team will craft a bespoke itinerary tailored to your vision."
        />

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 border border-gold/30 bg-gold/5 px-6 py-5 text-center"
          >
            <p className="font-serif text-lg text-charcoal">
              Thank you for your reservation request.
            </p>
            <p className="mt-1 font-sans text-sm text-stone">
              Our team will craft your bespoke itinerary and respond within 24 hours.
            </p>
          </motion.div>
        )}

        <motion.form
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
          onSubmit={handleSubmit}
          noValidate
        >
          {/* Name Row */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div >
              <label
                htmlFor="firstName"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                First Name
              </label>
              <input
                id="firstName"
                type="text"
                value={form.firstName}
                onChange={(e) => updateField("firstName", e.target.value)}
                className={errors.firstName ? inputError : inputNormal}
                placeholder="Your first name"
              />
              {errors.firstName && (
                <p className="mt-1.5 font-sans text-[11px] text-red-600">{errors.firstName}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="lastName"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Last Name
              </label>
              <input
                id="lastName"
                type="text"
                value={form.lastName}
                onChange={(e) => updateField("lastName", e.target.value)}
                className={errors.lastName ? inputError : inputNormal}
                placeholder="Your last name"
              />
              {errors.lastName && (
                <p className="mt-1.5 font-sans text-[11px] text-red-600">{errors.lastName}</p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={errors.email ? inputError : inputNormal}
              placeholder="your@email.com"
            />
            {errors.email && (
              <p className="mt-1.5 font-sans text-[11px] text-red-600">{errors.email}</p>
            )}
          </div>

          {/* Date Row */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="bookingCheckIn"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Check-in Date
              </label>
              <input
                id="bookingCheckIn"
                type="date"
                min={today}
                value={form.checkIn}
                onChange={(e) => updateField("checkIn", e.target.value)}
                className={errors.checkIn ? inputError : inputNormal}
              />
              {errors.checkIn && (
                <p className="mt-1.5 font-sans text-[11px] text-red-600">{errors.checkIn}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="bookingCheckOut"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Check-out Date
              </label>
              <input
                id="bookingCheckOut"
                type="date"
                min={form.checkIn || today}
                value={form.checkOut}
                onChange={(e) => updateField("checkOut", e.target.value)}
                className={errors.checkOut ? inputError : inputNormal}
              />
              {errors.checkOut && (
                <p className="mt-1.5 font-sans text-[11px] text-red-600">{errors.checkOut}</p>
              )}
            </div>
          </div>

          {/* Villa & Guests Row */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="villa"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Preferred Villa
              </label>
              <select
                id="villa"
                value={form.villa}
                onChange={(e) => updateField("villa", e.target.value)}
                className={inputNormal}
              >
                <option value="">Select a villa</option>
                {villas.map((villa) => (
                  <option key={villa.id} value={villa.id}>
                    {villa.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="bookingGuests"
                className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
              >
                Number of Guests
              </label>
              <select
                id="bookingGuests"
                value={form.guests}
                onChange={(e) => updateField("guests", e.target.value)}
                className={inputNormal}
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label
              htmlFor="requests"
              className="mb-2 block font-sans text-xs uppercase tracking-[0.2em] text-stone"
            >
              Special Requests
            </label>
            <textarea
              id="requests"
              rows={4}
              value={form.requests}
              onChange={(e) => updateField("requests", e.target.value)}
              className={`${inputNormal} resize-none`}
              placeholder="Anniversaries, dietary preferences, arrival transfers..."
            />
          </div>

          {/* Submit */}
          <div className="pt-4 text-center">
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
              <span className="absolute inset-0 bg-gold z-0"></span>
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
          </div>
        </motion.form>
      </div>
    </section>
  );
}

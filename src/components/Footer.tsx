"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

const footerLinks = {
  resort: [
    { label: "Our Story", href: "#about" },
    { label: "Villas & Suites", href: "#villas" },
    { label: "Experiences", href: "#experiences" },
    { label: "Gallery", href: "#gallery" },
  ],
  services: [
    { label: "Private Dining", href: "#experiences" },
    { label: "Spa & Wellness", href: "#experiences" },
    { label: "Marine Expeditions", href: "#experiences" },
    { label: "Airport Transfers", href: "#booking" },
  ],
  contact: [
    { label: "reservations@aurelian.com", href: "mailto:reservations@aurelian.com" },
    { label: "+960 400 1234", href: "tel:+9604001234" },
    { label: "North Ari Atoll, Maldives", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-warm-black pt-20 pb-10 overflow-hidden" role="contentinfo">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-12 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              href="#hero"
              className="font-serif text-2xl font-light tracking-wider text-white"
            >
              Aurelian
            </a>
            <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-white/50">
              A private island sanctuary where nature and luxury exist in
              effortless harmony.
            </p>
          </div>

          {/* Resort Links */}
          <div>
            <h3 className="mb-4 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
              The Resort
            </h3>
            <ul className="space-y-3">
              {footerLinks.resort.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-white/50 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="mb-4 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
              Services
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-white/50 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-gold">
              Contact
            </h3>
            <ul className="space-y-3">
              {footerLinks.contact.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-white/50 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="mt-16 h-px w-full bg-white/10" />

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-sans text-xs text-white/30">
            &copy; {new Date().getFullYear()} Aurelian Resort. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Preferences"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="font-sans text-xs text-white/30 transition-colors hover:text-white/50"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

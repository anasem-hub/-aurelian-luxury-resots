"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "@/data/resort";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 z-50 w-full"
      >
        <div
          className={[
            "transition-all duration-700 ease-in-out",
            scrolled
              ? "mx-0 mt-0 rounded-none bg-white shadow-lg shadow-black/5"
              : "mx-3 mt-3 rounded-full bg-white/90 backdrop-blur-sm sm:mx-5 md:mx-8",
          ].join(" ")}
        >
          <nav
            className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 sm:px-6"
            aria-label="Main navigation"
          >
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2">
              <div
                data-preloader-target
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gold"
              >
                <span className="font-serif text-xs font-bold text-white">A</span>
              </div>
              <span className="font-serif text-lg font-semibold tracking-wide text-charcoal">
                Aurelian
              </span>
            </a>

            {/* Desktop Nav */}
            <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-[13px] font-medium text-charcoal/60 transition-colors duration-300 hover:text-charcoal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <a
              href="#booking"
              className="
                relative hidden lg:inline-block
                px-6 py-2 rounded-full
                bg-charcoal text-white
                font-sans text-[13px] font-medium
                overflow-hidden group
              "
            >
              <span className="relative z-10">Contact us</span>

              {/* Base */}
              <span className="absolute inset-0 bg-charcoal z-0" />

              {/* Subtle fast shimmer (nav-friendly) */}
              <span
                className="
                  absolute inset-0 z-0
                  bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.18),transparent)]
                  translate-x-[-100%]
                  group-hover:translate-x-[100%]
                  transition-transform duration-700 ease-out
                "
              />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex flex-col gap-1.5 lg:hidden"
            >
              <span
                className={[
                  "h-[1.5px] w-5 rounded-full bg-charcoal transition-all duration-300",
                  mobileOpen ? "translate-y-1 rotate-45" : "",
                ].join(" ")}
              />
              <span
                className={[
                  "h-[1.5px] w-5 rounded-full bg-charcoal transition-all duration-300",
                  mobileOpen ? "-translate-y-1 -rotate-45" : "",
                ].join(" ")}
              />
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-white lg:hidden"
          >
            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col items-center gap-7">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="font-serif text-2xl font-light text-charcoal transition-colors hover:text-gold"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navLinks.length * 0.08 }}
                >
                  <a
                    href="#booking"
                    onClick={() => setMobileOpen(false)}
                    className="mt-4 inline-block rounded-full bg-charcoal px-10 py-3.5 font-sans text-sm font-medium text-white transition-all duration-300 hover:bg-warm-black"
                  >
                    Reserve Your Stay
                  </a>
                </motion.li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

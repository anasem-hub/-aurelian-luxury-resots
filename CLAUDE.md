# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Role

Act as a Senior Frontend Engineer, UI/UX Designer, and Performance Optimization Expert. The quality bar for every decision is: **"Is this premium enough for a $2,000/night resort?"** If not, improve it.

## Build & Run Commands

```bash
npm run dev       # Start dev server (http://localhost:3000)
npm run build     # Production build (uses Turbopack)
npm run start     # Serve production build
npm run lint      # ESLint
```

No test framework is configured.

## Architecture

Single-page luxury resort landing page ("Aurelian") built with **Next.js 16 App Router**, **React 19**, **Tailwind CSS 4**, and **Framer Motion 12**.

### Key structural decisions

- **All components are client components** (`"use client"`) because Framer Motion animations require browser APIs. The only server component is `app/page.tsx`, which composes the sections.
- **No API layer** — all content lives as typed mock data in `src/data/resort.ts`. Components import data directly.
- **Path alias**: `@/*` maps to `src/*`.

### Data flow

`src/data/resort.ts` exports typed arrays (`villas`, `experiences`, `testimonials`, `galleryImages`, `specialOffer`, `navLinks`) with TypeScript interfaces. Components import and render these directly — no props drilling from the page.

### Animation system

Shared Framer Motion variants live in `src/lib/animations.ts` (`fadeUp`, `fadeIn`, `staggerContainer`, `scaleIn`, `slideInLeft`, `slideInRight`). All section animations use `whileInView` with `viewport={{ once: true, margin: "-80px" }}` for scroll-triggered entrance. Keep animations subtle — avoid excessive motion.

### Reusable component

`SectionHeading` renders subtitle (gold uppercase tracking), serif title, optional description, and a gold divider. Accepts a `light` prop for dark background sections.

## Design Tokens

Custom theme colors and fonts are defined via Tailwind's `@theme` directive in `src/app/globals.css`:

- **Gold accent**: `gold` / `gold-light` / `gold-dark` — primary brand color
- **Backgrounds**: `warm-black`, `charcoal`, `cream`, `warm-gray`, `ivory` — sections alternate light/dark
- **Typography**: `font-serif` (Playfair Display) for headings, `font-sans` (Inter) for body — loaded via `next/font/google` in `layout.tsx`

## Image handling

All images use `next/image` with Unsplash URLs. The `images.unsplash.com` domain is whitelisted in `next.config.ts`. Hero image has `priority`; all others have proper `sizes` attributes.

## Section alternation pattern

Sections follow a deliberate background rhythm: ivory → cream → warm-black → ivory → cream → image overlay → ivory. New sections should maintain this alternation for visual contrast.

## Code Standards

- **TypeScript always** — proper props typing on every component, interfaces for data shapes.
- **Tailwind CSS only** — no inline styles, no CSS modules.
- **One component per section** — each section is its own file in `src/components/`. Keep files modular; avoid monolithic components.
- **Semantic HTML** — use `section`, `nav`, `article`, `blockquote`, `footer` appropriately. Add `aria` attributes where needed and maintain contrast ratios.
- **Responsiveness is mandatory** — mobile-first with `sm:` / `md:` / `lg:` breakpoints. Never ignore small screens.
- **Minimize JS** — avoid unnecessary client-side logic. Optimize rendering; prefer CSS transitions for simple hover states, reserve Framer Motion for scroll-triggered entrances.

## Design Principles

- Premium, minimal, elegant — inspired by Aman Resorts, Four Seasons, Ritz Carlton.
- Focus on generous whitespace, considered typography, and grid layouts.
- Avoid clutter — if an element doesn't serve the narrative of luxury and calm, remove it.

## Do NOT

- Generate placeholder filler or junk UI.
- Mix styling approaches (Tailwind only).
- Create cluttered or messy layouts.
- Add unnecessary complexity or over-engineer solutions.

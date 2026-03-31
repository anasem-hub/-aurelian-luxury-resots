# Frontend Skills & Standards

Practical reference for building and extending the Aurelian luxury resort website.

---

## Core Stack

| Tool                   | Version | Purpose                           |
| ---------------------- | ------- | --------------------------------- |
| Next.js (App Router)   | 16      | Framework, routing, image optim.  |
| React                  | 19      | UI runtime                        |
| TypeScript             | 6       | Type safety (strict mode)         |
| Tailwind CSS           | 4       | Styling via `@theme` tokens       |
| Framer Motion          | 12      | Scroll & entrance animations      |
| embla-carousel-react   | —       | Carousel (planned, not installed) |

> **Carousel status**: Testimonials currently uses a custom `useState` + `AnimatePresence` carousel. Migrate to `embla-carousel-react` when adding swipe/drag support or more carousel instances. Install with `npm install embla-carousel-react`.

---

## Folder Structure

### Current (flat)

```
src/
  app/
    globals.css         # @theme tokens, scrollbar, selection
    layout.tsx          # Root layout, Google Fonts, Navbar + Footer
    page.tsx            # Section composition
  components/           # All components at one level
  data/
    resort.ts           # Mock data + TypeScript interfaces
  lib/
    animations.ts       # Shared Framer Motion variants
```

### Target (nested — adopt as the project grows)

```
src/
  app/
  components/
    layout/             # Navbar, Footer, page wrappers
    sections/           # Hero, About, FeaturedVillas, etc.
    ui/                 # SectionHeading, buttons, inputs, cards
  data/
  lib/
  types/                # Shared interfaces (extracted from data/)
```

Migrate when component count exceeds ~15 or when adding pages beyond the landing page.

---

## UI/UX Principles

- **Whitespace is a feature** — generous `py-28 md:py-36` section padding; `max-w-7xl` content width.
- **Typography hierarchy** — serif (`Playfair Display`, `font-light`) for headings, sans-serif (`Inter`) for body. Never use serif for body text.
- **Visual storytelling** — lead with full-bleed imagery and short evocative copy. Avoid text-heavy layouts.
- **Grid-based layouts** — Tailwind grid with `grid-cols-1 → md:grid-cols-2 → lg:grid-cols-3` progression.
- **Section rhythm** — alternate light/dark backgrounds (ivory → cream → warm-black → ivory). Every new section must maintain this cadence.

---

## Component Patterns

### Section component anatomy

Every section follows this shape:

```tsx
"use client";

export function SectionName() {
  return (
    <section id="section-id" className="bg-{token} py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading subtitle="..." title="..." />
        {/* Content */}
      </div>
    </section>
  );
}
```

- `id` matches the `navLinks` href for smooth-scroll targeting.
- Outer `section` owns the background. Inner `div` owns max-width and padding.
- Use `SectionHeading` for the subtitle/title/divider block. Pass `light` on dark backgrounds.

### Props-driven architecture

- Every component owns an explicit TypeScript `interface` for its props.
- Data interfaces (`Villa`, `Experience`, `Testimonial`, `GalleryImage`, `Offer`) live in `src/data/resort.ts`.
- Components import data directly — no prop-drilling from the page level.

### Hover & interaction conventions

| Element         | Pattern                                                |
| --------------- | ------------------------------------------------------ |
| Image cards     | `group` + `group-hover:scale-105` with `duration-700`  |
| Buttons (gold)  | `bg-gold` → hover: `bg-transparent text-gold`          |
| Buttons (ghost) | `border-white/30` → hover: `border-white bg-white/10`  |
| Links           | `text-white/70` → hover: `text-gold-light`             |
| Gallery tiles   | Overlay fades in: `bg-warm-black/0 → bg-warm-black/20` |

---

## Color System

Defined in `globals.css` under `@theme`. Use Tailwind class names, never raw hex.

| Token        | Hex       | Usage                                 |
| ------------ | --------- | ------------------------------------- |
| `gold`       | `#c9a96e` | Primary accent, buttons, highlights   |
| `gold-light` | `#e2c996` | Accent on dark backgrounds            |
| `gold-dark`  | `#a07d3f` | Hover state, feature tags             |
| `charcoal`   | `#1a1a1a` | Primary text                          |
| `warm-black` | `#0d0d0d` | Dark section backgrounds              |
| `cream`      | `#faf6f0` | Light section backgrounds (alternate) |
| `warm-gray`  | `#f5f0ea` | Subtle background variant             |
| `stone`      | `#8a8070` | Secondary/muted text                  |
| `ivory`      | `#fffdf7` | Page background, default sections     |

---

## Typography Scale

| Context              | Classes                                                         |
| -------------------- | --------------------------------------------------------------- |
| Hero heading         | `font-serif text-5xl md:text-7xl lg:text-8xl font-light`       |
| Section heading      | `font-serif text-4xl md:text-5xl font-light leading-tight`     |
| Card heading         | `font-serif text-2xl md:text-3xl font-light`                   |
| Section subtitle     | `font-sans text-xs font-medium uppercase tracking-[0.3em]`     |
| Body text            | `font-sans text-base leading-relaxed`                           |
| Small labels/tags    | `font-sans text-[10px] uppercase tracking-[0.2em]`             |

---

## Animation Guidelines

All shared variants live in `src/lib/animations.ts`.

| Variant            | Duration | Easing                      | Use case                        |
| ------------------ | -------- | --------------------------- | ------------------------------- |
| `fadeUp`           | 0.8s     | `[0.25, 0.1, 0.25, 1]`     | Default section entrance        |
| `fadeIn`           | 1.0s     | `easeOut`                   | Hero elements, overlays         |
| `staggerContainer` | —        | `staggerChildren: 0.15`    | Parent of repeated items        |
| `scaleIn`          | 0.6s     | `[0.25, 0.1, 0.25, 1]`     | Cards, modals                   |
| `slideInLeft`      | 0.8s     | `[0.25, 0.1, 0.25, 1]`     | Left column in two-col layouts  |
| `slideInRight`     | 0.8s     | `[0.25, 0.1, 0.25, 1]`     | Right column in two-col layouts |

### Rules

- Always use `whileInView` with `viewport={{ once: true, margin: "-80px" }}` — animate once, trigger 80px before entering view.
- Use `staggerContainer` as parent + `fadeUp` on children for card grids.
- Prefer CSS `transition-all duration-300` for simple hover states. Reserve Framer Motion for scroll-triggered entrances.
- No motion on elements smaller than a card. No bouncing, spinning, or attention-seeking effects.

---

## Responsive Strategy

Mobile-first. All base styles target small screens; larger breakpoints add complexity.

| Breakpoint | Tailwind | Typical change                            |
| ---------- | -------- | ----------------------------------------- |
| Base       | —        | Single column, smaller type, stacked CTAs |
| `sm:`      | 640px    | 2-column gallery, side-by-side buttons    |
| `md:`      | 768px    | 2-column grids, larger headings           |
| `lg:`      | 1024px   | 3-column grids, desktop nav visible       |

### Navbar breakpoint

- `lg:hidden` — mobile hamburger menu
- `lg:flex` — desktop horizontal nav

---

## Performance Checklist

- `next/image` for every image — no raw `<img>` tags.
- `priority` only on the Hero background image.
- `sizes` attribute on all images reflecting actual rendered widths.
- Scroll listeners use `{ passive: true }`.
- Carousel auto-play clears interval on unmount.
- Body scroll locked when mobile menu is open, restored on close and cleanup.

---

## Accessibility Checklist

- Semantic elements: `section`, `nav`, `article`, `blockquote`, `footer`, `cite`.
- Heading hierarchy: single `h1` in Hero, `h2` per section (via `SectionHeading`), `h3` for cards.
- Every `input`/`select`/`textarea` has an associated `label` with matching `htmlFor`/`id`.
- Interactive controls have `aria-label` (nav buttons, carousel dots).
- Carousel dots use `role="tablist"` and `role="tab"` with `aria-selected`.
- Mobile menu button has `aria-expanded`.
- Decorative SVGs have `aria-hidden="true"`.

---

## SEO

- `metadata` exported from `layout.tsx` — title, description, keywords, Open Graph.
- Structured headings: H1 (Hero) → H2 (sections) → H3 (cards).
- All images have descriptive `alt` text — no empty or generic alts.
- Semantic landmarks: `<main>`, `<nav>`, `<footer role="contentinfo">`.

---

## Design Inspiration

- **Aman Resorts** — restraint, negative space, nature-forward
- **Four Seasons** — editorial photography, warm tones
- **Apple** — typographic precision, spacing discipline
- **Airbnb Luxe** — aspirational storytelling, curated imagery

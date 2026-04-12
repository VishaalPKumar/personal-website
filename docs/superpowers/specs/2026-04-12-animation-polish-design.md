# Animation Polish Design

**Date:** 2026-04-12  
**Goal:** Make every page feel smooth, sleek, and intentional — eliminating all sources of visual choppiness.

---

## Problem Statement

The UI has several sources of perceived choppiness:
- `filter: blur()` during scroll (GPU-intensive, causes frame drops)
- Globe appearing abruptly with no loading state
- Year tab switching with no transition (cards just swap)
- Cards with no hover micro-interactions (feel unresponsive)
- `duration`-based hover transitions instead of spring-based
- No `scroll-behavior: smooth` globally

---

## Animation System Principles

All animations follow these rules:

- **Entry easing:** `[0.22, 1, 0.36, 1]` (expo out) — fast start, graceful settle
- **Interaction easing:** `spring { stiffness: 300, damping: 30 }` — physical, responsive
- **Blur:** Only permitted in the hero (one-time page load). Never on scroll.
- **Stagger:** Grid items stagger at `i * 0.05s` max — fast enough to feel snappy
- **GPU hints:** `will-change: transform` implied via Framer Motion's layout system

---

## Component Changes

### `ScrollReveal`
- **Remove** `filter: blur(8px)` — primary jank source on scroll
- **Keep** `opacity: 0→1` and `y: 30→0`
- **Tighten** easing to `[0.22, 1, 0.36, 1]`, duration `0.5s`

### `TravelGlobeLoader`
- Add a **skeleton pulse** placeholder (rounded rectangle, shimmer) shown while the globe is loading
- Wrap the `Globe` component in a `motion.div` with `opacity: 0→1` fade once mounted and dimensions are ready
- Transition duration: `0.8s ease-out`

### `TravelPageContent`
- Wrap the trip card grid in `AnimatePresence` keyed on `activeYear`
- On year change: current cards **exit** (fade + `y: -10`) then incoming cards **enter** staggered (`y: 20→0`, `opacity: 0→1`, `i * 0.05s`)
- Year tab indicator already uses `layoutId` spring — no change needed

### `TripCard`
- Convert `<Link>` wrapper to `<motion.div>` wrapping `<Link>`
- Add `whileHover: { y: -3 }` with `type: "spring", stiffness: 300, damping: 25`
- Add subtle box-shadow elevation on hover via CSS transition (keeps it GPU-friendly)

### `GoalCard`
- Wrap root `<div>` in `motion.div`
- Add `whileHover: { y: -2 }` with spring
- Remove CSS `hover:shadow-md` — let Framer handle the elevation feel

### `Card`
- Replace `transition: { duration: 0.2 }` on `whileHover` with `type: "spring", stiffness: 300, damping: 25`
- Keep existing `y: -6` lift and gradient reveal

### `PageTransition`
- Switch from `ease: "easeOut"` to `ease: [0.22, 1, 0.36, 1]`
- Increase duration from `0.4` to `0.5s`
- Change `y: 20` to `y: 16` (slightly less travel for snappier feel)

### `globals.css`
- Add `scroll-behavior: smooth` to `html`
- Add `backface-visibility: hidden` and `transform: translateZ(0)` to animated elements via a utility class

---

## Files Changed

- `src/components/scroll-reveal.tsx`
- `src/components/travel-globe-loader.tsx`
- `src/components/travel-globe.tsx`
- `src/components/travel-page-content.tsx`
- `src/components/trip-card.tsx`
- `src/components/goal-card.tsx`
- `src/components/card.tsx`
- `src/components/page-transition.tsx`
- `src/app/globals.css`

---

## Success Criteria

- Scrolling through any page produces no visible blur/jank
- The globe loads with a skeleton → smooth fade-in (no pop)
- Switching years on Travel page shows animated card transitions
- Hovering any card produces an immediate, spring-like response
- The overall experience feels "butter smooth"

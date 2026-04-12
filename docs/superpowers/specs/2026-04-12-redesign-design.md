# Personal website v2 — design polish spec

**Date:** 2026-04-12  
**Approach:** Balanced polish — elevate what's already there, fix audit failures, no framework changes  
**Stack:** Next.js (app dir), TypeScript, Tailwind CSS v4, Framer Motion

---

## 1. Color system

### Problem
Three accent colors in use across UI chrome: teal (`#2A9D8F`), yellow (`#E9C46A`), and orange (`#E76F51`). This fragments visual identity — each stat pill has its own color, the homepage photo uses a tri-color gradient border, and the page feels inconsistent.

### Solution
Consolidate to a single accent color: teal `#2A9D8F`.

**What changes:**
- Homepage photo border: `from-accent via-[#E9C46A] to-[#E76F51]` → single teal gradient (`from-accent/80 to-accent/30`)
- Stat pills (Bloomberg, UPenn '24, NYC): each-its-own-color → all use the same teal tint style (`bg-accent/10 text-accent border-accent/20`)
- Any other UI chrome using yellow or orange → converted to teal equivalents

**What stays:**
- Floating hobby icon colors (F1 red, football green, fitness yellow) — these are illustrative/personality, not structural UI chrome
- Background tokens: light `#f8f6f3`, dark `#0a0a1a` — both are good
- Grain noise overlay at 3% opacity

---

## 2. Homepage

### Hero
No changes. The floating objects, character stagger, role rotator, mouse-reactive spotlight, scroll indicator, and spring physics are all well-built.

### About section
- Photo border: tri-color gradient → teal-only gradient (see §1)
- Heading: "About Me" → "About me" (sentence case)
- Stat pills: uniform teal tint (see §1)
- Social links: unchanged
- Layout (2-col photo + bio grid): unchanged
- No new sections added below the fold

---

## 3. Projects page

### Problem
Equal 2-column card grid is the most generic AI-generated layout pattern.

### Solution
Replace with an **alternating layout**: each project alternates image-left/text-right and image-right/text-left. Full width per project row. Creates natural rhythm and gives each project real estate.

**Card structure per row:**
- Image side: fills ~55% width, `aspect-video`, rounded corners, subtle teal shadow on hover
- Text side: title, description (full, not line-clamped), tags, "View project →" link
- Hover state: image lifts slightly (`y: -4`), teal accent border fades in on text side
- No card border on the container — elevation is communicated by hover state only

**Page header:** "Projects" → "My projects" (sentence case). Subtitle unchanged.

---

## 4. Travel page

### Globe
No changes.

### Trip cards
**Current:** flag thumbnail (40×28px) + title + date + arrow in a border rectangle.

**New:** image-led card using country photos from `public/images/`. 
- Card is a fixed-height block (e.g., `h-40`) with the country image as background
- Fallback for missing images: solid teal gradient background (`from-accent/40 to-accent/10`) so cards without a matching image still look intentional
- Dark gradient overlay (`from-transparent to-black/60`) from bottom for text legibility
- Flag rendered as a small emoji or `<Image>` inset in the bottom-left corner
- Title in white, semibold; date below in white/60
- On hover: image scales slightly (`scale(1.03)`), overlay darkens slightly
- No border on the card itself

**Year groupings:**
- Kept. Year label upgraded: larger, bolder, treated as a typographic divider (e.g., `text-3xl font-bold`) rather than a small subtitle
- Cards switch from a vertical list to a responsive grid (`grid-cols-2 md:grid-cols-3`) per year group

**Individual trip pages:** No changes (journal-style MDX layout stays).

---

## 5. Goals page

### Problem
Kanban board is a dashboard UX pattern — appropriate for project management tools, heavy for a personal goals page.

### Solution
Replace with a **grouped vertical list** with three sections: "To do", "In progress", "Completed".

**Section header:** section name (sentence case) + count badge in teal tint  
**Goal row:** status dot (teal for in-progress, muted for to-do, checkmark for completed) + title + category tag (right-aligned, muted)  
**Interaction:** rows are static (no individual goal detail pages exist — adding `[slug]/page.tsx` routes is out of scope)  
**Sorting:** same as current (date descending within each group)

---

## 6. Blog page

### Problem
Currently a placeholder with no real listing design.

### Solution
Clean post listing:
- Each row: title (left, linked), excerpt (one line, muted), date (right-aligned), read-time estimate
- No card borders — whitespace and subtle hover background (`bg-muted/50`) provide separation
- Tag filter strip at top (shown only if ≥2 distinct tags exist across posts)
- Empty state: "No posts yet. Check back soon." — plain text, no illustration

---

## 7. Memories page

Light audit only — no structural changes:
- Apply single-accent color fix (§1)
- Ensure headings use sentence case
- No layout or component changes

---

## 8. Footer

### Current
Two items: copyright (left), GitHub + LinkedIn (right).

### New
Three rows:
1. Centered nav row: Projects · Travel · Goals · Blog (same links as navbar, smaller text)
2. Thin border divider
3. Copyright (left) + GitHub, LinkedIn (right) — same as current

---

## 9. Custom 404 page

New file: `src/app/not-found.tsx`

Contents:
- Large "404" in display size, teal accent
- Short line: "Nothing here." (plain, dry)
- Single button: "Go home →" linking to `/`
- No animation, no illustration, no stock imagery
- Uses existing color tokens and Geist font

---

## 10. OG meta tags

Add to `src/app/layout.tsx` root metadata export:
```ts
openGraph: {
  title: "Vishaal Kumar",
  description: "Software Engineer. Traveler. Builder.",
  url: "https://vishaalkumar.com",
  siteName: "Vishaal Kumar",
  images: [{ url: "/og.png", width: 1200, height: 630 }],
  type: "website",
},
twitter: {
  card: "summary_large_image",
  title: "Vishaal Kumar",
  description: "Software Engineer. Traveler. Builder.",
  images: ["/og.png"],
},
```

Create `public/og.png`: dark background (`#0a0a1a`), name in Geist at ~64px, tagline at ~24px, teal accent line below name. Can be generated as a static PNG — no dynamic OG image generation needed.

Each page's existing `metadata` export already sets `title` and `description` — no changes needed there beyond ensuring they're present on every page.

---

## 11. Typography — sitewide

- All page headings → sentence case
  - "Projects" → "My projects"
  - "Travel" → "Travel" (already sentence case, no change)
  - "Goals" → "Goals" (already fine)
  - "About Me" → "About me"
- Add `text-wrap: balance` to all `h1`–`h3` elements in `globals.css`
- Section heading subtitles: already sentence case, no changes

---

## Implementation order

1. Color system (§1) — global, unblocks everything
2. Sitewide typography fixes (§11)
3. Homepage about section (§2)
4. Projects page layout (§3)
5. Travel trip cards (§4)
6. Goals page (§5)
7. Blog page (§6)
8. Memories audit (§7)
9. Footer (§8)
10. Custom 404 (§9)
11. OG meta tags + og.png (§10)

---

## Out of scope

- Hero changes
- Individual trip page (MDX layout) changes
- Memories structural changes
- Homepage preview strips
- Any new pages beyond 404
- Framework or library migrations

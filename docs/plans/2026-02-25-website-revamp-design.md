# Personal Website Revamp — Design Document

**Date:** 2026-02-25
**Author:** Vishaal Kumar
**Status:** Approved

## Overview

Full rewrite of vishaalkumar.com from Hugo to Next.js. Goals: breathtaking minimal + motion UI, interactive travel map, and a monthly memories page migrated from Instagram.

## Tech Stack

- **Framework:** Next.js 14 (App Router), TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **3D Globe:** react-globe.gl
- **2D Map:** react-map-gl (Mapbox)
- **Content:** MDX via next-mdx-remote
- **Images:** Next.js Image optimization (sharp)
- **Deployment:** Vercel
- **Domain:** vishaalkumar.com

## Site Structure

| Route | Description |
|-------|-------------|
| `/` | Hero landing page with animated intro, section previews |
| `/about` | Bio, photo, quick stats |
| `/experience` | Work + education timeline |
| `/projects` | Project showcase grid |
| `/travel` | 3D globe hero → 2D detail map → trip entries |
| `/memories` | Year-grouped monthly magazine-style photo spreads |
| `/goals` | Kanban board (To Do / In Progress / Completed) |
| `/blog` | Blog posts |

## Navigation

- Fixed top nav bar: "VK" logo left, page links right
- Smooth underline animation on hover
- Hamburger menu on mobile
- Dark/light mode toggle

## Homepage

- Animated name entrance (fade-up/stagger)
- One-liner subtitle
- Scroll indicator
- Preview sections: latest project, travel map snippet, recent memory
- Each preview links to full page

## Travel Page

### 3D Globe Hero
- Full-width rotating globe (react-globe.gl)
- Pins on every visited city, arcs for travel routes
- Auto-rotates, user can grab and spin
- Click pin for tooltip with destination name

### 2D Detail Map
- Mapbox interactive map below globe
- Markers for each destination
- Click marker → popup card: flag, city, dates, thumbnail, "Read more" link

### Trip Entries
- Cards grouped by year below the map
- Each links to full trip page (city breakdowns, food reviews, slideshows)

### Data Model
- Single `travels.json` with coordinates, dates, trip slugs, photos
- Both globe and map consume same data source

## Memories Page

### Overview
- Year selector (tabs/pills) at top: 2025, 2026, ...
- 12-card month grid (hero thumbnail + month name)
- Click month → full magazine spread

### Month Spread
- Full-width hero image
- Asymmetric photo mosaic with captions
- Text highlights (paragraph or bullets)
- Prev/next month navigation with slide/fade transition

### Content Format
- MDX files: `/content/memories/2025/january.mdx`
- Photos: `/public/images/memories/2025/01/`

## Goals Page

- Kanban-style three-column layout: To Do / In Progress / Completed
- Cards with category badges, descriptions
- Carries over existing resolutions content

## Visual Design

### Color Palette
- Light mode: white/off-white backgrounds, charcoal text, teal accent (#2A9D8F)
- Dark mode: deep navy/near-black, light gray text, same accent
- Minimal color — whitespace and motion do the work

### Typography
- Clean geometric sans-serif (Inter or Geist)
- Large, confident heading sizes
- Same family for body at lighter weight

### Animation System (Framer Motion)
- Page transitions: fade + slight slide
- Scroll-triggered reveals: elements fade up on viewport entry
- Hover states: cards lift with shadow, images zoom slightly
- Loading states: skeleton/shimmer
- Hero: staggered text entrance

### Responsive
- Mobile-first design
- Globe scales down on mobile
- Memories grid → 2-col or single column
- Nav collapses to hamburger

## Content Migration

All existing Hugo markdown content migrates to MDX:
- 4 work experiences + 1 education entry → `/content/experience/`
- 4 projects → `/content/projects/`
- 3 travel entries → `/content/travel/`
- Resolutions → `/content/goals/`
- About page → `/content/about.mdx`
- Images copy to `/public/images/`

## Existing Content Inventory

### Experience
- Bloomberg FT (Sep 2024–Present)
- Bloomberg Intern (Jun–Aug 2023)
- Amazon SDE Intern (Jun–Aug 2022)
- C3 AI Intern (Jun–Aug 2021)
- UPenn: BS NETS + MS Data Science

### Projects
- Cookbook iOS App
- Minecraft (C++/OpenGL)
- Rummy iOS App
- SkySift distributed search engine

### Travel
- Germany (Hamburg, Berlin, Munich, Baden-Baden)
- Spain (Madrid, Toledo, Segovia, Valencia, Barcelona, Costa Brava)
- Italy (coming soon)

### Goals/Resolutions
- Skydiving (completed, Jan 2025, Dubai)

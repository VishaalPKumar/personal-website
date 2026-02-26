# Personal Website Revamp — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Rebuild vishaalkumar.com as a Next.js site with breathtaking minimal + motion UI, interactive travel map, and monthly memories page.

**Architecture:** Next.js 14 App Router with TypeScript. Content stored as MDX files loaded via next-mdx-remote. Framer Motion for all animations. react-globe.gl for 3D travel globe, react-map-gl for 2D detail map. Tailwind CSS for styling. Deployed to Vercel.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, Framer Motion, react-globe.gl, react-map-gl (Mapbox), next-mdx-remote, gray-matter

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.js`, `.gitignore`
- Create: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`

**Step 1: Initialize Next.js project**

Run from `/Users/vishaalkumar/Desktop/personal-website-v2`:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

Note: Select defaults when prompted. This will scaffold the project in the current directory.

**Step 2: Install dependencies**

```bash
npm install framer-motion react-globe.gl react-map-gl mapbox-gl next-mdx-remote gray-matter next-themes
npm install -D @types/mapbox-gl
```

**Step 3: Clean up scaffolded files**

Remove default Next.js boilerplate content from `src/app/page.tsx` and `src/app/globals.css`. Replace with minimal placeholders:

`src/app/page.tsx`:
```tsx
export default function Home() {
  return (
    <main>
      <h1>Vishaal Kumar</h1>
    </main>
  );
}
```

`src/app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #ffffff;
  --foreground: #1a1a2e;
  --accent: #2A9D8F;
}

.dark {
  --background: #0a0a1a;
  --foreground: #e0e0e0;
  --accent: #2A9D8F;
}
```

**Step 4: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js project with dependencies"
```

---

## Task 2: Design System & Theme

**Files:**
- Modify: `tailwind.config.ts`
- Create: `src/lib/fonts.ts`
- Modify: `src/app/globals.css`
- Create: `src/components/theme-provider.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: Configure Tailwind theme**

`tailwind.config.ts`:
```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        accent: "var(--accent)",
        "accent-light": "#3DC4B4",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        border: "var(--border)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease-out",
        "fade-in": "fadeIn 0.5s ease-out",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
```

**Step 2: Set up CSS variables for light/dark mode**

`src/app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: #fafafa;
    --foreground: #1a1a2e;
    --accent: #2A9D8F;
    --muted: #f5f5f5;
    --muted-foreground: #6b7280;
    --border: #e5e7eb;
  }

  .dark {
    --background: #0a0a1a;
    --foreground: #e0e0e0;
    --accent: #2A9D8F;
    --muted: #1a1a2e;
    --muted-foreground: #9ca3af;
    --border: #2a2a3e;
  }

  body {
    @apply bg-background text-foreground antialiased;
    font-feature-settings: "rlig" 1, "calt" 1;
  }

  ::selection {
    @apply bg-accent/20;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
```

**Step 3: Create theme provider**

`src/components/theme-provider.tsx`:
```tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ReactNode } from "react";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </NextThemesProvider>
  );
}
```

**Step 4: Update root layout**

`src/app/layout.tsx`:
```tsx
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vishaal Kumar",
  description: "Software Engineer. Traveler. Builder.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

Note: If `geist` font package isn't included by create-next-app, install it: `npm install geist`

**Step 5: Verify dev server runs**

```bash
npm run dev
```

Visit http://localhost:3000 — should show "Vishaal Kumar" with correct fonts and theme support.

**Step 6: Commit**

```bash
git add -A
git commit -m "feat: design system with Tailwind theme, dark mode, and Geist fonts"
```

---

## Task 3: Layout Components (Nav, Footer, Page Transitions)

**Files:**
- Create: `src/components/navbar.tsx`
- Create: `src/components/footer.tsx`
- Create: `src/components/page-transition.tsx`
- Create: `src/components/theme-toggle.tsx`
- Create: `src/components/mobile-menu.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: Create theme toggle**

`src/components/theme-toggle.tsx`:
```tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 rounded-lg hover:bg-muted transition-colors"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      )}
    </button>
  );
}
```

**Step 2: Create navbar**

`src/components/navbar.tsx`:
```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { MobileMenu } from "./mobile-menu";

const links = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/travel", label: "Travel" },
  { href: "/memories", label: "Memories" },
  { href: "/goals", label: "Goals" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight hover:text-accent transition-colors"
        >
          VK
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium transition-colors hover:text-accent ${
                pathname === link.href ? "text-accent" : "text-muted-foreground"
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full" />
              )}
            </Link>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile nav */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <MobileMenu links={links} />
        </div>
      </div>
    </nav>
  );
}
```

**Step 3: Create mobile menu**

`src/components/mobile-menu.tsx`:
```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface MobileMenuProps {
  links: { href: string; label: string }[];
}

export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-lg hover:bg-muted transition-colors"
        aria-label="Toggle menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {open ? (
            <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
          ) : (
            <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>
          )}
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-16 left-0 right-0 bg-background border-b border-border p-6"
          >
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`text-lg font-medium transition-colors ${
                    pathname === link.href ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

**Step 4: Create page transition wrapper**

`src/components/page-transition.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

**Step 5: Create footer**

`src/components/footer.tsx`:
```tsx
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Vishaal Kumar</p>
        <div className="flex items-center gap-6">
          <Link href="https://github.com/VishaalPKumar" target="_blank" className="hover:text-accent transition-colors">
            GitHub
          </Link>
          <Link href="https://linkedin.com/in/vishaalpkumar" target="_blank" className="hover:text-accent transition-colors">
            LinkedIn
          </Link>
        </div>
      </div>
    </footer>
  );
}
```

**Step 6: Wire into root layout**

Update `src/app/layout.tsx` to include Navbar and Footer wrapping `{children}`, with `pt-16` on main content to account for fixed nav.

**Step 7: Verify**

```bash
npm run dev
```

Check: navbar renders with links, theme toggle works, mobile hamburger menu opens/closes, footer shows at bottom.

**Step 8: Commit**

```bash
git add -A
git commit -m "feat: navbar, footer, theme toggle, mobile menu, page transitions"
```

---

## Task 4: Content System (MDX Utilities)

**Files:**
- Create: `src/lib/mdx.ts`
- Create: `src/lib/types.ts`

**Step 1: Define content types**

`src/lib/types.ts`:
```ts
export interface Experience {
  slug: string;
  type: "work-experience" | "education";
  company?: string;
  institution?: string;
  role?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  techStack?: string[];
  accomplishments?: string[];
  degrees?: Degree[];
  awards?: string[];
  activities?: string[];
  content: string;
}

export interface Degree {
  name: string;
  gpa?: string;
  date?: string;
  major?: string;
  minor?: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  tags: string[];
  order?: number;
  content: string;
}

export interface TravelDestination {
  slug: string;
  title: string;
  date: string;
  flag: string;
  tags: string[];
  draft: boolean;
  content: string;
}

export interface TravelPin {
  city: string;
  country: string;
  lat: number;
  lng: number;
  tripSlug: string;
  date: string;
}

export interface Goal {
  slug: string;
  title: string;
  date: string;
  status: "to do" | "in progress" | "completed";
  categories: string[];
  tags: string[];
  content: string;
}

export interface Memory {
  slug: string;
  year: number;
  month: number;
  monthName: string;
  title: string;
  heroImage: string;
  photos: MemoryPhoto[];
  content: string;
}

export interface MemoryPhoto {
  src: string;
  caption?: string;
  span?: "wide" | "tall" | "normal";
}
```

**Step 2: Create MDX content loader**

`src/lib/mdx.ts`:
```ts
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "content");

export function getContentFiles(subdir: string): string[] {
  const dir = path.join(contentDir, subdir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .filter((f) => !f.startsWith("_"));
}

export function getContentBySlug<T>(subdir: string, slug: string): T & { content: string } {
  const fullPath = path.join(contentDir, subdir, `${slug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  return { ...data, slug, content } as T & { content: string };
}

export function getAllContent<T>(subdir: string): (T & { content: string })[] {
  const files = getContentFiles(subdir);
  return files.map((file) => {
    const slug = file.replace(/\.mdx?$/, "");
    return getContentBySlug<T>(subdir, slug);
  });
}
```

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: content types and MDX loading utilities"
```

---

## Task 5: Content Migration

**Files:**
- Create: `content/experience/bloomberg-ft.mdx`
- Create: `content/experience/bloomberg-intern.mdx`
- Create: `content/experience/amazon.mdx`
- Create: `content/experience/c3.mdx`
- Create: `content/experience/upenn.mdx`
- Create: `content/projects/skysift.mdx`
- Create: `content/projects/minecraft.mdx`
- Create: `content/projects/cookbook.mdx`
- Create: `content/projects/rummy.mdx`
- Create: `content/travel/germany.mdx`
- Create: `content/travel/spain.mdx`
- Create: `content/travel/italy.mdx`
- Create: `content/goals/skydiving.mdx`
- Create: `content/about.mdx`
- Create: `data/travels.json`
- Copy: all images from old site's `static/images/` → `public/images/`

**Step 1: Copy all images from old site**

```bash
cp -r /Users/vishaalkumar/Desktop/personal-website/static/images/* /Users/vishaalkumar/Desktop/personal-website-v2/public/images/
```

Note: Create `public/images/` dir first if it doesn't exist.

**Step 2: Migrate experience content**

Convert each Hugo markdown file to MDX with YAML frontmatter. Preserve all data fields. Example for `content/experience/bloomberg-ft.mdx`:

```mdx
---
type: work-experience
company: Bloomberg
role: Software Engineer
location: New York, NY
startDate: "2024-09-23"
techStack: []
accomplishments: []
---
```

Do this for all 5 experience files (bloomberg-ft, bloomberg-intern, amazon, c3, upenn), preserving all frontmatter fields exactly from the Hugo originals.

**Step 3: Migrate project content**

Convert each project to MDX. Preserve title, date, description, image, tags, order. Keep the markdown body content (descriptions, features, image references). Replace Hugo shortcodes:
- `{{< youtube id="..." >}}` → use a custom `<YouTube id="..." />` component (create in Task 8)
- `{{< slideshow >}}` / `{{< slide >}}` → use a custom `<Slideshow>` / `<Slide>` component (create in Task 8)

**Step 4: Migrate travel content**

Convert each travel post to MDX. Preserve title, date, flag, tags, draft status. Keep the full body content with city descriptions, food reviews, etc.

**Step 5: Migrate goals content**

Convert skydiving.mdx with frontmatter: title, date, status ("completed"), categories, tags.

**Step 6: Create about.mdx**

```mdx
---
title: About
---

Hey! I'm Vishaal, a software engineer based in NYC. I recently graduated from the University of Pennsylvania with a BSE in Networked & Social Systems Engineering and an MSE in Data Science, and now I work at Bloomberg as a software engineer.

In my free time, I love to travel and explore the world, play basketball, and build projects!
```

**Step 7: Create travel pins data**

`data/travels.json`:
```json
{
  "pins": [
    { "city": "Hamburg", "country": "Germany", "lat": 53.5511, "lng": 9.9937, "tripSlug": "germany", "date": "2024-07" },
    { "city": "Berlin", "country": "Germany", "lat": 52.5200, "lng": 13.4050, "tripSlug": "germany", "date": "2024-07" },
    { "city": "Munich", "country": "Germany", "lat": 48.1351, "lng": 11.5820, "tripSlug": "germany", "date": "2024-07" },
    { "city": "Baden-Baden", "country": "Germany", "lat": 48.7606, "lng": 8.2408, "tripSlug": "germany", "date": "2024-07" },
    { "city": "Madrid", "country": "Spain", "lat": 40.4168, "lng": -3.7038, "tripSlug": "spain", "date": "2024-05" },
    { "city": "Toledo", "country": "Spain", "lat": 39.8628, "lng": -4.0273, "tripSlug": "spain", "date": "2024-05" },
    { "city": "Segovia", "country": "Spain", "lat": 40.9429, "lng": -4.1088, "tripSlug": "spain", "date": "2024-05" },
    { "city": "Valencia", "country": "Spain", "lat": 39.4699, "lng": -0.3763, "tripSlug": "spain", "date": "2024-05" },
    { "city": "Barcelona", "country": "Spain", "lat": 41.3874, "lng": 2.1686, "tripSlug": "spain", "date": "2024-05" },
    { "city": "Costa Brava", "country": "Spain", "lat": 41.7210, "lng": 2.8487, "tripSlug": "spain", "date": "2024-05" },
    { "city": "Dubai", "country": "UAE", "lat": 25.2048, "lng": 55.2708, "tripSlug": "", "date": "2025-01" }
  ],
  "arcs": [
    { "startLat": 53.5511, "startLng": 9.9937, "endLat": 52.5200, "endLng": 13.4050 },
    { "startLat": 52.5200, "startLng": 13.4050, "endLat": 48.1351, "endLng": 11.5820 },
    { "startLat": 48.1351, "startLng": 11.5820, "endLat": 48.7606, "endLng": 8.2408 },
    { "startLat": 40.4168, "startLng": -3.7038, "endLat": 39.4699, "endLng": -0.3763 },
    { "startLat": 39.4699, "startLng": -0.3763, "endLat": 41.3874, "endLng": 2.1686 }
  ]
}
```

**Step 8: Commit**

```bash
git add -A
git commit -m "feat: migrate all content from Hugo to MDX format"
```

---

## Task 6: Reusable UI Components

**Files:**
- Create: `src/components/section-heading.tsx`
- Create: `src/components/card.tsx`
- Create: `src/components/badge.tsx`
- Create: `src/components/scroll-reveal.tsx`
- Create: `src/components/youtube-embed.tsx`
- Create: `src/components/slideshow.tsx`

**Step 1: Create scroll-reveal animation wrapper**

`src/components/scroll-reveal.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ScrollReveal({ children, delay = 0, className }: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

**Step 2: Create section heading**

`src/components/section-heading.tsx`:
```tsx
import { ScrollReveal } from "./scroll-reveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <ScrollReveal>
      <div className="mb-12">
        <h2 className="text-4xl font-bold tracking-tight">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-muted-foreground text-lg">{subtitle}</p>
        )}
      </div>
    </ScrollReveal>
  );
}
```

**Step 3: Create card component**

`src/components/card.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  href?: string;
}

export function Card({ children, className = "", href }: CardProps) {
  const Wrapper = href ? motion.a : motion.div;
  return (
    <Wrapper
      href={href}
      whileHover={{ y: -4, boxShadow: "0 10px 40px -10px rgba(0,0,0,0.15)" }}
      transition={{ duration: 0.2 }}
      className={`rounded-xl border border-border bg-background p-6 transition-colors ${className}`}
    >
      {children}
    </Wrapper>
  );
}
```

**Step 4: Create badge component**

`src/components/badge.tsx`:
```tsx
interface BadgeProps {
  label: string;
  color?: string;
  textColor?: string;
}

export function Badge({ label, color = "#2A9D8F", textColor = "#fff" }: BadgeProps) {
  return (
    <span
      className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={{ backgroundColor: color, color: textColor }}
    >
      {label}
    </span>
  );
}
```

**Step 5: Create YouTube embed**

`src/components/youtube-embed.tsx`:
```tsx
interface YouTubeEmbedProps {
  id: string;
}

export function YouTubeEmbed({ id }: YouTubeEmbedProps) {
  return (
    <div className="relative w-full aspect-video rounded-lg overflow-hidden my-6">
      <iframe
        src={`https://www.youtube.com/embed/${id}`}
        title="YouTube video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}
```

**Step 6: Create slideshow component**

`src/components/slideshow.tsx`:
```tsx
"use client";

import { useState } from "react";
import Image from "next/image";

interface Slide {
  src: string;
  alt: string;
}

interface SlideshowProps {
  slides: Slide[];
}

export function Slideshow({ slides }: SlideshowProps) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <div className="relative max-w-2xl mx-auto my-8 rounded-xl overflow-hidden shadow-lg">
      <div className="relative aspect-[4/3]">
        <Image
          src={slides[current].src}
          alt={slides[current].alt}
          fill
          className="object-contain"
        />
      </div>
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition-colors"
      >
        &larr;
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-black/70 transition-colors"
      >
        &rarr;
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === current ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
```

**Step 7: Commit**

```bash
git add -A
git commit -m "feat: reusable UI components (cards, badges, scroll reveal, slideshow)"
```

---

## Task 7: Homepage

**Files:**
- Modify: `src/app/page.tsx`
- Create: `src/components/hero.tsx`
- Create: `src/components/home-preview-section.tsx`

**Step 1: Create hero component**

`src/components/hero.tsx`:
```tsx
"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center items-center text-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-6xl md:text-8xl font-bold tracking-tight"
      >
        Vishaal Kumar
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="mt-6 text-xl md:text-2xl text-muted-foreground max-w-xl"
      >
        Software Engineer. Traveler. Builder.
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-16"
      >
        <svg
          className="w-6 h-6 text-muted-foreground animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
```

**Step 2: Create home preview section component**

`src/components/home-preview-section.tsx`:
```tsx
import Link from "next/link";
import { ScrollReveal } from "./scroll-reveal";
import { ReactNode } from "react";

interface HomePreviewProps {
  title: string;
  href: string;
  children: ReactNode;
}

export function HomePreviewSection({ title, href, children }: HomePreviewProps) {
  return (
    <ScrollReveal>
      <section className="py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <Link
            href={href}
            className="text-sm text-accent hover:underline font-medium"
          >
            View all &rarr;
          </Link>
        </div>
        {children}
      </section>
    </ScrollReveal>
  );
}
```

**Step 3: Build homepage**

`src/app/page.tsx` — Compose Hero + preview sections for latest project, travel snippet, and recent memory. Use `PageTransition` wrapper. Each preview section shows 1-2 cards linking to full pages.

**Step 4: Verify**

```bash
npm run dev
```

Check: hero animates in, scroll indicator shows, preview sections reveal on scroll.

**Step 5: Commit**

```bash
git add -A
git commit -m "feat: homepage with animated hero and preview sections"
```

---

## Task 8: About Page

**Files:**
- Create: `src/app/about/page.tsx`

**Step 1: Build about page**

Load `content/about.mdx` via MDX utilities. Render with:
- `PageTransition` wrapper
- Profile photo (`/images/me.JPG`) with rounded corners
- MDX-rendered bio text
- Quick stats row (e.g., "Bloomberg", "UPenn '24", "NYC")
- Social links (GitHub, LinkedIn)

**Step 2: Verify and commit**

```bash
git add -A
git commit -m "feat: about page with profile photo and bio"
```

---

## Task 9: Experience Page

**Files:**
- Create: `src/app/experience/page.tsx`
- Create: `src/components/experience-timeline.tsx`

**Step 1: Create timeline component**

A vertical timeline layout. Each entry shows:
- Company/institution name and logo (if available)
- Role and location
- Date range (formatted nicely, "Present" for ongoing)
- Tech stack badges
- Accomplishments as bullet list
- Education entries show degrees, GPA, awards, activities

Left side: timeline line with dots. Right side: content cards. Alternating layout on desktop optional.

**Step 2: Build experience page**

Load all experience MDX files. Sort work experiences by startDate descending. Separate education section below. Wrap in `PageTransition` + `ScrollReveal` for each entry.

**Step 3: Verify and commit**

```bash
git add -A
git commit -m "feat: experience page with timeline layout"
```

---

## Task 10: Projects Page

**Files:**
- Create: `src/app/projects/page.tsx`
- Create: `src/app/projects/[slug]/page.tsx`
- Create: `src/components/project-card.tsx`

**Step 1: Create project card**

Card showing: image thumbnail, title, description snippet, tech tags. Hover lifts card. Links to `/projects/[slug]`.

**Step 2: Build projects index page**

Load all project MDX files. Render as responsive grid (2 cols desktop, 1 col mobile). Each card uses `ScrollReveal` with staggered delays.

**Step 3: Build project detail page**

Dynamic route `[slug]`. Load single project MDX. Render with:
- Hero image
- Title, date, tags
- MDX body content (with YouTube and Slideshow components available)
- Back link to /projects

**Step 4: Verify and commit**

```bash
git add -A
git commit -m "feat: projects page with grid and detail views"
```

---

## Task 11: Travel Page (Globe + Map + Trips)

**Files:**
- Create: `src/app/travel/page.tsx`
- Create: `src/app/travel/[slug]/page.tsx`
- Create: `src/components/travel-globe.tsx`
- Create: `src/components/travel-map.tsx`
- Create: `src/components/trip-card.tsx`

**Step 1: Create 3D globe component**

`src/components/travel-globe.tsx`:
- Load `data/travels.json` pins and arcs
- Render `react-globe.gl` with:
  - Dark globe texture for dark mode, light for light mode
  - Colored points for each city pin
  - Arcs connecting cities within trips
  - Auto-rotation (slow)
  - Click handler: show tooltip with city name
  - Responsive: smaller on mobile
- Wrap in `"use client"` with dynamic import (`next/dynamic` with `ssr: false`) since globe needs browser APIs

**Step 2: Create 2D map component**

`src/components/travel-map.tsx`:
- Mapbox GL map with markers for each destination
- Custom styled markers (accent-colored dots)
- Click marker → popup with: city, country, dates, thumbnail, link to trip page
- Style: light/dark map style matching site theme
- Needs `NEXT_PUBLIC_MAPBOX_TOKEN` env variable

Note: User will need to get a free Mapbox API token. Add `.env.local` with placeholder.

**Step 3: Create trip card**

Simple card with flag image, country name, date, short description. Links to `/travel/[slug]`.

**Step 4: Build travel index page**

Layout (top to bottom):
1. Section heading: "Travel"
2. Globe component (full-width, ~500px height)
3. Map component (full-width, ~400px height)
4. Trip cards grouped by year

**Step 5: Build trip detail page**

Dynamic route `[slug]`. Render MDX content with city sections, food reviews, image slideshows.

**Step 6: Verify and commit**

```bash
git add -A
git commit -m "feat: travel page with 3D globe, Mapbox detail map, and trip entries"
```

---

## Task 12: Memories Page

**Files:**
- Create: `src/app/memories/page.tsx`
- Create: `src/app/memories/[year]/[month]/page.tsx`
- Create: `src/components/memory-month-card.tsx`
- Create: `src/components/photo-mosaic.tsx`
- Create: `src/components/year-selector.tsx`
- Create: `content/memories/` directory structure
- Create: `content/memories/2025/january.mdx` (template)

**Step 1: Create year selector**

`src/components/year-selector.tsx`:
- Horizontal pill/tab buttons for each year that has content
- Active year highlighted with accent color
- Smooth underline animation on selection

**Step 2: Create month card**

`src/components/memory-month-card.tsx`:
- Square-ish card with hero thumbnail background
- Month name overlay at bottom
- Hover: slight zoom on image, shadow lift
- Links to `/memories/[year]/[month]`

**Step 3: Create photo mosaic**

`src/components/photo-mosaic.tsx`:
- CSS grid-based asymmetric photo layout
- Some photos span 2 columns ("wide"), some span 2 rows ("tall"), most are 1x1 ("normal")
- Each photo has optional caption overlay on hover
- Responsive: reduces columns on mobile

**Step 4: Build memories index page**

- Year selector at top
- 12 month cards in 3x4 grid (or 4x3)
- Only show months that have content (gray out others)
- `ScrollReveal` on each card with stagger

**Step 5: Build month spread page**

`/memories/[year]/[month]/page.tsx`:
- Full-width hero image
- Photo mosaic below
- Text highlights section
- Prev/next month navigation with animated transitions
- `PageTransition` wrapper

**Step 6: Create template memory MDX**

`content/memories/2025/january.mdx`:
```mdx
---
title: January 2025
year: 2025
month: 1
monthName: January
heroImage: /images/memories/2025/01/hero.jpg
photos:
  - src: /images/memories/2025/01/photo1.jpg
    caption: "New Year's celebration"
    span: wide
  - src: /images/memories/2025/01/photo2.jpg
    caption: "Skydiving in Dubai"
    span: tall
  - src: /images/memories/2025/01/photo3.jpg
    caption: "Desert safari"
---

Started the year with a bang — skydiving in Dubai! Conquered my fear of heights and kicked off 2025 in the best way possible.
```

This serves as the template. User will create one per month with their exported Instagram photos.

**Step 7: Verify and commit**

```bash
git add -A
git commit -m "feat: memories page with year selector, month grid, and magazine spreads"
```

---

## Task 13: Goals Page

**Files:**
- Create: `src/app/goals/page.tsx`
- Create: `src/components/kanban-board.tsx`
- Create: `src/components/goal-card.tsx`

**Step 1: Create goal card**

Card showing: title, date, category badges (colored per `colors.yaml` scheme). Status indicator dot.

**Step 2: Create kanban board**

Three-column layout:
- "To Do" (gray header)
- "In Progress" (blue header)
- "Completed" (green header)

Each column shows count and lists goal cards. Responsive: stacks vertically on mobile.

**Step 3: Build goals page**

Load all goal MDX files. Group by status. Render kanban board with `ScrollReveal`.

**Step 4: Verify and commit**

```bash
git add -A
git commit -m "feat: goals page with kanban board layout"
```

---

## Task 14: Blog Page

**Files:**
- Create: `src/app/blog/page.tsx`
- Create: `src/app/blog/[slug]/page.tsx`
- Create: `content/blog/` directory

**Step 1: Build blog index**

Simple page with "Coming soon..." message for now, styled nicely with the site's typography. Structure is ready for future posts.

**Step 2: Build blog detail route**

Dynamic `[slug]` route that loads and renders MDX. Ready for when content is added.

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: blog page placeholder with MDX support"
```

---

## Task 15: Final Polish & Deployment

**Files:**
- Create: `.env.local` (with Mapbox token placeholder)
- Create: `vercel.json` (if needed)
- Modify: `package.json` (verify build script)
- Create: `public/favicon.ico`

**Step 1: Add environment variable template**

`.env.local`:
```
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here
```

**Step 2: Test production build**

```bash
npm run build
npm run start
```

Verify all pages render without errors. Check:
- [ ] Homepage hero animation
- [ ] Navigation works on all pages
- [ ] Dark/light mode toggle
- [ ] Travel globe renders
- [ ] Travel map renders (with token)
- [ ] Mobile responsive on all pages
- [ ] Images load correctly
- [ ] Page transitions work

**Step 3: Initialize Vercel deployment**

```bash
npx vercel
```

Follow prompts to link to Vercel account and deploy. Set `NEXT_PUBLIC_MAPBOX_TOKEN` as environment variable in Vercel dashboard.

**Step 4: Connect domain**

In Vercel dashboard, add `vishaalkumar.com` as custom domain. Update DNS records as instructed.

**Step 5: Final commit**

```bash
git add -A
git commit -m "feat: deployment configuration and final polish"
```

---

## Summary

| Task | Description | Key Files |
|------|-------------|-----------|
| 1 | Project scaffolding | Next.js + deps |
| 2 | Design system & theme | Tailwind, CSS vars, fonts |
| 3 | Layout components | Nav, footer, transitions |
| 4 | Content system | MDX loader, types |
| 5 | Content migration | All Hugo content → MDX |
| 6 | Reusable UI components | Cards, badges, slideshow |
| 7 | Homepage | Hero + preview sections |
| 8 | About page | Bio + photo |
| 9 | Experience page | Timeline layout |
| 10 | Projects page | Grid + detail views |
| 11 | Travel page | Globe + map + trips |
| 12 | Memories page | Year selector + magazine spreads |
| 13 | Goals page | Kanban board |
| 14 | Blog page | Placeholder + MDX support |
| 15 | Final polish & deploy | Build, test, Vercel |

# Design polish implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Polish the personal website's visual design by fixing the color system, upgrading page layouts, and filling in missing pages (404, OG image, blog listing).

**Architecture:** Work outward from the global color system, then fix pages in dependency order. Each task is independently shippable and verifiable with `npm run build`. No new libraries are added — the existing stack (Next.js App Router, Tailwind v4, Framer Motion) handles everything.

**Tech Stack:** Next.js 16 App Router, TypeScript, Tailwind CSS v4, Framer Motion, next-mdx-remote

---

## File map

| File | Action | Purpose |
|------|--------|---------|
| `src/app/globals.css` | Modify | Add `text-wrap: balance` to h1–h3 |
| `src/app/page.tsx` | Modify | Fix photo border gradient, "About me" heading, uniform stat pills |
| `src/app/projects/page.tsx` | Modify | "My projects" heading, use `ProjectRow` instead of `ProjectCard` |
| `src/components/project-row.tsx` | **Create** | Alternating image-left/right project layout row |
| `src/lib/types.ts` | Modify | Add `image?` to `TravelDestination`; add `BlogPost` type |
| `src/components/trip-card.tsx` | Modify | Image-led card with gradient overlay, flag as inset |
| `src/components/travel-page-content.tsx` | Modify | Grid `grid-cols-2 md:grid-cols-3` |
| `content/travel/*.mdx` | Modify | Add `image` frontmatter to trips with destination photos |
| `src/app/goals/page.tsx` | Modify | Remove `KanbanBoard`, use `GoalList` |
| `src/components/goal-list.tsx` | **Create** | Grouped vertical list with status sections |
| `src/app/blog/page.tsx` | Modify | Real listing with empty state, tag filter |
| `src/components/blog-list.tsx` | **Create** | Client component for tag-filtered post listing |
| `src/app/blog/[slug]/page.tsx` | Modify | Use shared `BlogPost` from `types.ts` |
| `src/components/memories-view.tsx` | Audit | Confirm no stray multi-accent colors |
| `src/components/footer.tsx` | Modify | Add centered nav row above copyright |
| `src/app/not-found.tsx` | **Create** | Custom 404 page |
| `src/app/opengraph-image.tsx` | **Create** | OG image via Next.js ImageResponse |
| `src/app/layout.tsx` | Modify | Add openGraph + twitter metadata |

---

## Task 1: Color system — homepage

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Fix the photo border gradient**

In `src/app/page.tsx`, replace the multi-color gradient on the photo wrapper div with a single-teal gradient:

```tsx
// BEFORE
<div className="relative max-w-xs w-full aspect-[3/4] rounded-3xl p-1 bg-gradient-to-br from-accent via-[#E9C46A] to-[#E76F51] shadow-2xl shadow-accent/10">

// AFTER
<div className="relative max-w-xs w-full aspect-[3/4] rounded-3xl p-1 bg-gradient-to-br from-accent/80 to-accent/20 shadow-2xl shadow-accent/20">
```

- [ ] **Step 2: Simplify the stats array and fix the heading**

Replace the `stats` array and the "About Me" heading in `src/app/page.tsx`:

```tsx
// Replace the stats array (remove per-item color)
const stats = [
  { label: "Bloomberg" },
  { label: "UPenn '24" },
  { label: "NYC" },
];
```

```tsx
// BEFORE
<h2 className="text-4xl font-bold tracking-tight mb-8">
  About Me
</h2>

// AFTER
<h2 className="text-4xl font-bold tracking-tight mb-8">
  About me
</h2>
```

- [ ] **Step 3: Make all stat pills use the same teal tint class**

```tsx
// BEFORE
{stats.map((stat) => (
  <span
    key={stat.label}
    className={`border rounded-full px-5 py-2.5 text-sm font-semibold ${stat.color}`}
  >
    {stat.label}
  </span>
))}

// AFTER
{stats.map((stat) => (
  <span
    key={stat.label}
    className="border rounded-full px-5 py-2.5 text-sm font-semibold bg-accent/10 text-accent border-accent/20"
  >
    {stat.label}
  </span>
))}
```

- [ ] **Step 4: Build check**

```bash
npm run build
```

Expected: no TypeScript errors.

- [ ] **Step 5: Commit**

```bash
git add src/app/page.tsx
git commit -m "fix: consolidate homepage to single teal accent"
```

---

## Task 2: Typography — sitewide

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Add `text-wrap: balance` to headings in globals.css**

After the `html { scroll-behavior: smooth; }` rule inside `@layer base`, add:

```css
h1, h2, h3 {
  text-wrap: balance;
}
```

- [ ] **Step 2: Build check**

```bash
npm run build
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/app/globals.css
git commit -m "style: add text-wrap balance to headings sitewide"
```

---

## Task 3: Projects page — alternating layout

**Files:**
- Create: `src/components/project-row.tsx`
- Modify: `src/app/projects/page.tsx`

- [ ] **Step 1: Create `src/components/project-row.tsx`**

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "./badge";

interface ProjectRowProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  index: number;
}

export function ProjectRow({ slug, title, description, image, tags, index }: ProjectRowProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col md:flex-row gap-8 items-center ${
        isEven ? "" : "md:flex-row-reverse"
      }`}
    >
      {/* Image */}
      <Link
        href={`/projects/${slug}`}
        className="w-full md:w-[55%] flex-shrink-0 group"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative aspect-video rounded-xl overflow-hidden shadow-lg shadow-black/10"
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 55vw"
          />
          <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-300" />
        </motion.div>
      </Link>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <Link href={`/projects/${slug}`}>
          <h3 className="text-2xl font-bold tracking-tight hover:text-accent transition-colors">
            {title}
          </h3>
        </Link>
        <p className="mt-3 text-muted-foreground leading-relaxed">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>
        <Link
          href={`/projects/${slug}`}
          className="inline-flex items-center gap-1.5 mt-5 text-sm font-medium text-accent hover:gap-2.5 transition-all duration-200"
        >
          View project <span>&rarr;</span>
        </Link>
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 2: Update `src/app/projects/page.tsx`**

Replace the entire file:

```tsx
import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { ProjectRow } from "@/components/project-row";
import { getAllContent } from "@/lib/mdx";
import type { Project } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Here are some of the projects I've worked on.",
};

export default function ProjectsPage() {
  const projects = getAllContent<Project>("projects").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <main className="max-w-5xl mx-auto px-6 pt-24 pb-16">
      <PageTransition>
        <SectionHeading
          title="My projects"
          subtitle="Here are some of the projects I've worked on."
        />
        <div className="flex flex-col gap-20">
          {projects.map((project, i) => (
            <ProjectRow
              key={project.slug}
              slug={project.slug}
              title={project.title}
              description={project.description}
              image={project.image}
              tags={project.tags}
              index={i}
            />
          ))}
        </div>
      </PageTransition>
    </main>
  );
}
```

- [ ] **Step 3: Build check**

```bash
npm run build
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/project-row.tsx src/app/projects/page.tsx
git commit -m "feat: projects page alternating layout"
```

---

## Task 4: Travel trip cards — image-led design

**Files:**
- Modify: `src/lib/types.ts`
- Modify: `src/components/trip-card.tsx`
- Modify: `src/components/travel-page-content.tsx`
- Modify: `content/travel/france.mdx`, `content/travel/mexico.mdx`, `content/travel/portugal.mdx`, `content/travel/uae24.mdx`, `content/travel/uae25.mdx`, `content/travel/virginia.mdx`, `content/travel/st_louis.mdx`

- [ ] **Step 1: Add `image?` field to `TravelDestination` in `src/lib/types.ts`**

```ts
export interface TravelDestination {
  slug: string;
  title: string;
  date: string;
  flag: string;
  tags: string[];
  draft: boolean;
  countryCode?: string;
  image?: string;   // destination photo for card background
  content: string;
}
```

- [ ] **Step 2: Update `src/components/trip-card.tsx`**

Replace the entire file:

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { TravelDestination } from "@/lib/types";

interface TripCardProps {
  trip: TravelDestination;
}

export function TripCard({ trip }: TripCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="relative h-40 rounded-xl overflow-hidden"
    >
      <Link href={`/travel/${trip.slug}`} className="block h-full">
        {/* Background: destination photo or teal gradient fallback */}
        {trip.image ? (
          <Image
            src={trip.image}
            alt={trip.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-accent/10" />
        )}

        {/* Dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

        {/* Content pinned to bottom-left */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <div className="flex items-end gap-2">
            {/* Flag thumbnail */}
            <div className="relative w-6 h-4 rounded-sm overflow-hidden border border-white/20 flex-shrink-0">
              <Image
                src={trip.flag}
                alt={`${trip.title} flag`}
                fill
                className="object-cover"
                sizes="24px"
              />
            </div>
            <div>
              <p className="font-semibold text-white text-sm leading-tight">
                {trip.title}
              </p>
              <p className="text-white/60 text-xs mt-0.5">
                {new Date(trip.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                })}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
```

- [ ] **Step 3: Update grid in `src/components/travel-page-content.tsx`**

Change the `AnimatePresence` wrapper's grid class:

```tsx
// BEFORE
className="grid grid-cols-1 sm:grid-cols-2 gap-4"

// AFTER
className="grid grid-cols-2 md:grid-cols-3 gap-4"
```

- [ ] **Step 4: Add `image` field to travel MDX files that have destination photos**

For each file below, open it and add the `image` line into the frontmatter block (after `flag:`).

**`content/travel/france.mdx`** — add:
```yaml
image: "/images/france.png"
```

**`content/travel/mexico.mdx`** — add:
```yaml
image: "/images/mexico.png"
```

**`content/travel/portugal.mdx`** — add:
```yaml
image: "/images/portugal.png"
```

**`content/travel/uae24.mdx`** — add:
```yaml
image: "/images/united-arab-emirates.png"
```

**`content/travel/uae25.mdx`** — add:
```yaml
image: "/images/united-arab-emirates.png"
```

**`content/travel/virginia.mdx`** — add:
```yaml
image: "/images/united-states.png"
```

**`content/travel/st_louis.mdx`** — add:
```yaml
image: "/images/united-states.png"
```

Trips without destination photos (germany, italy, spain) will render the teal gradient fallback — no changes needed to their MDX.

- [ ] **Step 5: Build check**

```bash
npm run build
```

Expected: no TypeScript errors.

- [ ] **Step 6: Commit**

```bash
git add src/lib/types.ts src/components/trip-card.tsx src/components/travel-page-content.tsx content/travel/
git commit -m "feat: travel trip cards upgraded to image-led design"
```

---

## Task 5: Goals page — grouped list

**Files:**
- Create: `src/components/goal-list.tsx`
- Modify: `src/app/goals/page.tsx`

- [ ] **Step 1: Create `src/components/goal-list.tsx`**

```tsx
"use client";

import { motion } from "framer-motion";
import type { Goal } from "@/lib/types";

const STATUS_LABELS: Record<Goal["status"], string> = {
  "in progress": "In progress",
  "to do": "To do",
  completed: "Completed",
};

const STATUS_DOT_CLASS: Record<Goal["status"], string> = {
  "in progress": "bg-accent",
  "to do": "bg-muted-foreground/40",
  completed: "bg-green-500",
};

const STATUS_ORDER: Goal["status"][] = ["in progress", "to do", "completed"];

interface GoalListProps {
  grouped: Record<Goal["status"], Goal[]>;
}

export function GoalList({ grouped }: GoalListProps) {
  return (
    <div className="flex flex-col gap-12">
      {STATUS_ORDER.map((status) => {
        const goals = grouped[status];
        if (goals.length === 0) return null;
        return (
          <div key={status}>
            {/* Section header */}
            <div className="flex items-center gap-3 pb-3 border-b border-border mb-4">
              <span className="font-bold text-lg">{STATUS_LABELS[status]}</span>
              <span className="bg-accent/10 text-accent border border-accent/20 rounded-full px-2.5 py-0.5 text-xs font-semibold">
                {goals.length}
              </span>
            </div>

            {/* Goal rows */}
            <div className="flex flex-col gap-2">
              {goals.map((goal, i) => (
                <motion.div
                  key={goal.slug}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.35, ease: "easeOut" }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-muted/40 hover:bg-muted/70 transition-colors"
                >
                  <span
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${STATUS_DOT_CLASS[status]}`}
                  />
                  <span className="flex-1 font-medium text-sm">{goal.title}</span>
                  {goal.categories[0] && (
                    <span className="text-xs text-muted-foreground capitalize">
                      {goal.categories[0]}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 2: Update `src/app/goals/page.tsx`**

Replace the entire file:

```tsx
import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { GoalList } from "@/components/goal-list";
import { getAllContent } from "@/lib/mdx";
import type { Goal } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Goals",
  description: "Things I want to do, am working on, and have accomplished.",
};

export default function GoalsPage() {
  const allGoals = getAllContent<Goal>("goals");

  const grouped: Record<Goal["status"], Goal[]> = {
    "in progress": [],
    "to do": [],
    completed: [],
  };

  for (const goal of allGoals) {
    const status = goal.status ?? "to do";
    grouped[status].push(goal);
  }

  for (const key of Object.keys(grouped) as Goal["status"][]) {
    grouped[key].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  return (
    <main className="max-w-3xl mx-auto px-6 pt-24 pb-16">
      <PageTransition>
        <SectionHeading
          title="Goals"
          subtitle="Things I want to do, am working on, and have accomplished."
        />
        <GoalList grouped={grouped} />
      </PageTransition>
    </main>
  );
}
```

- [ ] **Step 3: Build check**

```bash
npm run build
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/goal-list.tsx src/app/goals/page.tsx
git commit -m "feat: goals page - replace kanban with grouped list"
```

---

## Task 6: Blog page — real listing

**Files:**
- Modify: `src/lib/types.ts`
- Create: `src/components/blog-list.tsx`
- Modify: `src/app/blog/page.tsx`
- Modify: `src/app/blog/[slug]/page.tsx`

- [ ] **Step 1: Add `BlogPost` to `src/lib/types.ts`**

Append to the end of the file:

```ts
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  description?: string;
  tags?: string[];
  content: string;
}
```

- [ ] **Step 2: Create `src/components/blog-list.tsx`**

```tsx
"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogPost } from "@/lib/types";

function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

interface BlogListProps {
  posts: BlogPost[];
  allTags: string[];
}

export function BlogList({ posts, allTags }: BlogListProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? posts.filter((p) => p.tags?.includes(activeTag))
    : posts;

  return (
    <div>
      {/* Tag filter — only shown when ≥2 distinct tags */}
      {allTags.length >= 2 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveTag(null)}
            className={`border rounded-full px-3 py-1 text-sm transition-colors ${
              activeTag === null
                ? "bg-accent text-white border-accent"
                : "border-border text-muted-foreground hover:text-foreground hover:border-accent"
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`border rounded-full px-3 py-1 text-sm transition-colors ${
                activeTag === tag
                  ? "bg-accent text-white border-accent"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-accent"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {/* Post rows */}
      <div className="divide-y divide-border">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="flex items-baseline justify-between gap-6 py-5 group -mx-4 px-4 rounded-lg hover:bg-muted/30 transition-colors"
          >
            <div className="min-w-0">
              <h3 className="font-semibold group-hover:text-accent transition-colors">
                {post.title}
              </h3>
              {post.description && (
                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                  {post.description}
                </p>
              )}
            </div>
            <div className="text-right flex-shrink-0 text-sm text-muted-foreground">
              <p>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <p>{readingTime(post.content)} min read</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Replace `src/app/blog/page.tsx`**

```tsx
import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { BlogList } from "@/components/blog-list";
import { getAllContent } from "@/lib/mdx";
import type { BlogPost } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts, learnings, and stories.",
};

export default function BlogPage() {
  const posts = getAllContent<BlogPost>("blog").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const allTags = [...new Set(posts.flatMap((p) => p.tags ?? []))];

  if (posts.length === 0) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-16">
          <SectionHeading title="Blog" subtitle="Thoughts, learnings, and stories." />
          <p className="text-muted-foreground">No posts yet. Check back soon.</p>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-6 pt-24 pb-16">
        <SectionHeading title="Blog" subtitle="Thoughts, learnings, and stories." />
        <BlogList posts={posts} allTags={allTags} />
      </div>
    </PageTransition>
  );
}
```

- [ ] **Step 4: Update `src/app/blog/[slug]/page.tsx` to use the shared type**

Replace the inline `BlogPost` interface at the top of the file with an import:

```tsx
// BEFORE (remove this)
interface BlogPost {
  slug: string;
  title: string;
  date: string;
  content: string;
}

// AFTER (add this import at the top of the file)
import type { BlogPost } from "@/lib/types";
```

The rest of `blog/[slug]/page.tsx` is unchanged.

- [ ] **Step 5: Build check**

```bash
npm run build
```

Expected: no errors.

- [ ] **Step 6: Commit**

```bash
git add src/lib/types.ts src/components/blog-list.tsx src/app/blog/page.tsx src/app/blog/[slug]/page.tsx
git commit -m "feat: blog listing page with empty state and tag filter"
```

---

## Task 7: Memories audit

**Files:**
- Audit: `src/components/memories-view.tsx`
- Audit: `src/components/memory-month-card.tsx`

- [ ] **Step 1: Check `memories-view.tsx` for stray multi-accent colors**

Search for hardcoded yellow or orange values:

```bash
grep -n "#E9C46A\|#E76F51\|\[#E9C46A\]\|\[#E76F51\]" src/components/memories-view.tsx src/components/memory-month-card.tsx
```

Expected: no matches. If matches found, replace with `text-accent` / `bg-accent/10` equivalents.

- [ ] **Step 2: Build check**

```bash
npm run build
```

Expected: no errors.

- [ ] **Step 3: Commit (only if changes were made)**

```bash
git add src/components/memories-view.tsx src/components/memory-month-card.tsx
git commit -m "fix: memories components - remove multi-accent colors"
```

If Step 1 found no matches, skip this commit.

---

## Task 8: Footer upgrade

**Files:**
- Modify: `src/components/footer.tsx`

- [ ] **Step 1: Replace `src/components/footer.tsx`**

```tsx
import Link from "next/link";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/travel", label: "Travel" },
  { href: "/goals", label: "Goals" },
  { href: "/blog", label: "Blog" },
];

export function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Centered nav row */}
        <div className="flex justify-center gap-8 mb-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Vishaal Kumar</p>
          <div className="flex items-center gap-6">
            <Link
              href="https://github.com/VishaalPKumar"
              target="_blank"
              className="hover:text-accent transition-colors"
            >
              GitHub
            </Link>
            <Link
              href="https://linkedin.com/in/vishaalpkumar"
              target="_blank"
              className="hover:text-accent transition-colors"
            >
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Build check**

```bash
npm run build
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/footer.tsx
git commit -m "feat: footer - add centered nav row"
```

---

## Task 9: Custom 404 page

**Files:**
- Create: `src/app/not-found.tsx`

- [ ] **Step 1: Create `src/app/not-found.tsx`**

```tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <p className="text-8xl font-bold text-accent tabular-nums select-none">404</p>
      <p className="mt-4 text-xl text-muted-foreground">Nothing here.</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-border rounded-full px-6 py-3 text-sm font-medium hover:bg-foreground hover:text-background hover:border-foreground transition-all"
      >
        Go home <span>&rarr;</span>
      </Link>
    </div>
  );
}
```

- [ ] **Step 2: Build check**

```bash
npm run build
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/app/not-found.tsx
git commit -m "feat: custom 404 page"
```

---

## Task 10: OG image and meta tags

**Files:**
- Create: `src/app/opengraph-image.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create `src/app/opengraph-image.tsx`**

Next.js App Router automatically serves this file as the OG image for the root route when named `opengraph-image.tsx`.

```tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Vishaal Kumar — Software Engineer. Traveler. Builder.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a1a",
          fontFamily: "sans-serif",
        }}
      >
        {/* Teal accent bar */}
        <div
          style={{
            width: "60px",
            height: "4px",
            backgroundColor: "#2A9D8F",
            marginBottom: "32px",
            borderRadius: "2px",
          }}
        />
        {/* Name */}
        <p
          style={{
            fontSize: "72px",
            fontWeight: 700,
            color: "#e0e0e0",
            margin: 0,
            lineHeight: 1.1,
            letterSpacing: "-1px",
          }}
        >
          Vishaal Kumar
        </p>
        {/* Tagline */}
        <p
          style={{
            fontSize: "28px",
            color: "#9ca3af",
            margin: "20px 0 0",
          }}
        >
          Software Engineer. Traveler. Builder.
        </p>
      </div>
    ),
    size
  );
}
```

- [ ] **Step 2: Add openGraph and twitter metadata to `src/app/layout.tsx`**

Replace the existing `metadata` export:

```tsx
export const metadata: Metadata = {
  title: "Vishaal Kumar",
  description: "Software Engineer. Traveler. Builder.",
  openGraph: {
    title: "Vishaal Kumar",
    description: "Software Engineer. Traveler. Builder.",
    url: "https://vishaalkumar.com",
    siteName: "Vishaal Kumar",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishaal Kumar",
    description: "Software Engineer. Traveler. Builder.",
  },
};
```

Note: `opengraph-image.tsx` in `src/app/` is automatically picked up by Next.js as the OG image — no image URL needs to be specified manually in the metadata.

- [ ] **Step 3: Build check**

```bash
npm run build
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/opengraph-image.tsx src/app/layout.tsx
git commit -m "feat: OG image and social meta tags"
```

---

## Done

All 10 tasks complete. Run `npm run dev` and verify visually:

1. Homepage: teal-only photo border, uniform stat pills, "About me" heading
2. Projects: alternating image-left/right layout
3. Travel: image-led trip cards with gradient overlay, 2–3 col grid
4. Goals: grouped vertical list (in progress → to do → completed)
5. Blog: empty state or listing (depending on content)
6. Footer: nav row above copyright
7. 404: visit `/nonexistent` to see custom page
8. OG: visit `http://localhost:3000/opengraph-image` to preview the OG image

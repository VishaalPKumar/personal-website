import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { MemoriesView } from "@/components/memories-view";
import { getAllMemories } from "@/lib/memories";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Memories",
  description: "A monthly photo journal of life moments and adventures.",
};

export default function MemoriesPage() {
  const memories = getAllMemories();

  const years = [...new Set(memories.map((m) => m.year))].sort((a, b) => b - a);

  // If no memories exist yet, default to current year
  if (years.length === 0) {
    years.push(new Date().getFullYear());
  }

  return (
    <main className="max-w-6xl mx-auto px-6 pt-24 pb-16">
      <PageTransition>
        <SectionHeading
          title="Memories"
          subtitle="A monthly photo journal of life moments and adventures."
        />
        <MemoriesView memories={memories} years={years} />
      </PageTransition>
    </main>
  );
}

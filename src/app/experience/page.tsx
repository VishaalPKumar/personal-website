import { PageTransition } from "@/components/page-transition";
import { ExperienceRoadmap } from "@/components/experience-roadmap";
import { ScrollReveal } from "@/components/scroll-reveal";
import { getAllContent } from "@/lib/mdx";
import type { Experience } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience and education.",
};

export default function ExperiencePage() {
  const all = getAllContent<Experience>("experience");

  const work = all
    .filter((e) => e.type === "work-experience")
    .sort((a, b) => {
      const tA = a.startDate ? new Date(a.startDate).getTime() : 0;
      const tB = b.startDate ? new Date(b.startDate).getTime() : 0;
      return tB - tA;
    });

  const education = all.filter((e) => e.type === "education");

  return (
    <main className="max-w-2xl mx-auto px-6 pt-28 pb-16">
      <PageTransition>
        {/* Header */}
        <ScrollReveal>
          <div className="mb-16">
            <p className="font-mono text-xs text-muted-foreground/40 uppercase tracking-widest mb-3">
              Career
            </p>
            <h1 className="text-5xl font-bold tracking-tight leading-none mb-4">
              The journey.
            </h1>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              From enterprise AI to e-commerce to fintech — four years of shipping software, ending up at Bloomberg.
            </p>
          </div>
        </ScrollReveal>

        {/* Roadmap */}
        <ExperienceRoadmap workEntries={work} educationEntries={education} />
      </PageTransition>
    </main>
  );
}

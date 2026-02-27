import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { getAllContent } from "@/lib/mdx";
import type { Experience } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience and education.",
};

export default function ExperiencePage() {
  const allExperience = getAllContent<Experience>("experience");

  const workExperiences = allExperience
    .filter((e) => e.type === "work-experience")
    .sort((a, b) => {
      const dateA = a.startDate ? new Date(a.startDate).getTime() : 0;
      const dateB = b.startDate ? new Date(b.startDate).getTime() : 0;
      return dateB - dateA;
    });

  const education = allExperience.filter((e) => e.type === "education");

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <PageTransition>
        <SectionHeading title="Experience" />
        <ExperienceTimeline entries={workExperiences} type="work-experience" />

        <div className="mt-16" />

        <SectionHeading title="Education" />
        <ExperienceTimeline entries={education} type="education" />
      </PageTransition>
    </main>
  );
}

import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ProjectCard } from "@/components/project-card";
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
    <main className="max-w-6xl mx-auto px-6 pt-24 pb-16">
      <PageTransition>
        <SectionHeading
          title="Projects"
          subtitle="Here are some of the projects I've worked on."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ScrollReveal key={project.slug} delay={i * 0.1}>
              <ProjectCard
                slug={project.slug}
                title={project.title}
                description={project.description}
                image={project.image}
                tags={project.tags}
              />
            </ScrollReveal>
          ))}
        </div>
      </PageTransition>
    </main>
  );
}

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

import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PageTransition } from "@/components/page-transition";
import { Badge } from "@/components/badge";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { Slideshow } from "@/components/slideshow";
import { getAllContent, getContentBySlug } from "@/lib/mdx";
import type { Project } from "@/lib/types";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllContent<Project>("projects");
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getContentBySlug<Project>("projects", slug);
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getContentBySlug<Project>("projects", slug);

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <PageTransition>
        <Link
          href="/projects"
          className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          &larr; Back to Projects
        </Link>

        <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-8">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 896px"
          />
        </div>

        <h1 className="text-4xl font-bold">{project.title}</h1>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-muted-foreground">
            {new Date(project.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
            })}
          </span>
          {project.tags.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>

        <article className="prose prose-neutral dark:prose-invert mt-8 max-w-none">
          <MDXRemote
            source={project.content}
            components={{ YouTubeEmbed, Slideshow }}
          />
        </article>
      </PageTransition>
    </main>
  );
}

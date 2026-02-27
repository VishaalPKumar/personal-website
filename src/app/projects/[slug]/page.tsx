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
  return { title: `${project.title} | Vishaal Kumar`, description: project.description };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getContentBySlug<Project>("projects", slug);

  return (
    <PageTransition>
      <main>
        {/* Full-bleed hero image */}
        <div className="relative w-full h-[50vh] md:h-[60vh]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-4xl mx-auto">
            <Link
              href="/projects"
              className="inline-flex items-center text-sm text-foreground/70 hover:text-foreground transition-colors mb-4 backdrop-blur-sm bg-background/30 rounded-full px-3 py-1"
            >
              &larr; Projects
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{project.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-foreground/60 text-sm">
                {new Date(project.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                })}
              </span>
              {project.tags.map((tag) => (
                <Badge key={tag} label={tag} />
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-6 py-12">
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{project.description}</p>
          <article className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-accent prose-img:rounded-xl">
            <MDXRemote
              source={project.content}
              components={{ YouTubeEmbed, Slideshow }}
            />
          </article>
        </div>
      </main>
    </PageTransition>
  );
}

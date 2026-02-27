import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PageTransition } from "@/components/page-transition";
import { ScrollReveal } from "@/components/scroll-reveal";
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
    title: `${project.title} | Vishaal Kumar`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getContentBySlug<Project>("projects", slug);

  return (
    <PageTransition>
      <main>
        {/* Hero image */}
        <div className="relative w-full h-[45vh] md:h-[55vh]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>

        {/* Title overlapping hero */}
        <div className="relative max-w-3xl mx-auto px-6 -mt-24">
          <ScrollReveal>
            <Link
              href="/projects"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 bg-background/80 backdrop-blur-sm rounded-full px-4 py-2 border border-border/50"
            >
              &larr; Projects
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              {project.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="text-sm text-muted-foreground">
                {new Date(project.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                })}
              </span>
              {project.tags.map((tag) => (
                <Badge key={tag} label={tag} />
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Article content */}
        <div className="max-w-3xl mx-auto px-6 py-16">
          <ScrollReveal>
            <article
              className="prose prose-lg prose-neutral dark:prose-invert max-w-none
              prose-headings:font-bold prose-headings:tracking-tight
              prose-h2:text-2xl prose-h2:mt-14 prose-h2:mb-5 prose-h2:pb-2 prose-h2:border-b prose-h2:border-border
              prose-h3:text-lg prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-accent
              prose-p:leading-relaxed prose-p:text-foreground/80
              prose-li:text-foreground/80
              prose-strong:text-foreground
              prose-a:text-accent prose-a:no-underline hover:prose-a:underline
              prose-img:rounded-2xl prose-img:shadow-lg"
            >
              <MDXRemote
                source={project.content}
                components={{ YouTubeEmbed, Slideshow }}
              />
            </article>
          </ScrollReveal>
        </div>
      </main>
    </PageTransition>
  );
}

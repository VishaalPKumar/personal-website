import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PageTransition } from "@/components/page-transition";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Badge } from "@/components/badge";
import { PhotoMosaic } from "@/components/photo-mosaic";
import { getAllContent, getContentBySlug } from "@/lib/mdx";
import type { Goal } from "@/lib/types";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

const categoryColors: Record<string, string> = {
  project: "#264653",
  travel: "#2A9D8F",
  learning: "#E9C46A",
  fitness: "#cbf3f0",
  experience: "#E76F51",
};

const categoryTextColors: Record<string, string> = {
  learning: "#000",
  fitness: "#000",
};

export async function generateStaticParams() {
  const goals = getAllContent<Goal>("goals");
  return goals.map((goal) => ({ slug: goal.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const goal = getContentBySlug<Goal>("goals", slug);

  return {
    title: `${goal.title} | Vishaal Kumar`,
    description: goal.content,
  };
}

export default async function GoalDetailPage({ params }: Props) {
  const { slug } = await params;
  const goal = getContentBySlug<Goal>("goals", slug);

  return (
    <PageTransition>
      <main>
        <div className="relative overflow-hidden py-24 md:py-32">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-[#E9C46A]/10" />
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#E76F51]/5 blur-3xl" />

          <div className="relative mx-auto max-w-4xl px-6">
            <Link
              href="/goals"
              className="mb-8 inline-flex items-center rounded-full border border-border/50 bg-background/50 px-4 py-2 text-sm text-muted-foreground backdrop-blur-sm transition-colors hover:text-foreground"
            >
              &larr; Goals
            </Link>

            <div className="max-w-3xl">
              <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
                {goal.title}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  {new Date(goal.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
                {goal.location && (
                  <span className="text-sm text-muted-foreground">
                    {goal.location}
                  </span>
                )}
              </div>

              {goal.categories.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {goal.categories.map((category) => (
                    <Badge
                      key={category}
                      label={category.charAt(0).toUpperCase() + category.slice(1)}
                      color={categoryColors[category] ?? "#666"}
                      textColor={categoryTextColors[category] ?? "#fff"}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {goal.photos && goal.photos.length > 0 && (
          <div className="mx-auto -mt-6 max-w-5xl px-6">
            <ScrollReveal>
              <PhotoMosaic
                photos={goal.photos.map((src) => ({ src }))}
              />
            </ScrollReveal>
          </div>
        )}

        <div className="mx-auto max-w-3xl px-6 py-16">
          <ScrollReveal>
            <article
              className="prose prose-lg dark:prose-invert max-w-none
              prose-headings:font-bold prose-headings:tracking-tight
              prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-6 prose-h2:pl-4 prose-h2:border-l-[3px] prose-h2:border-accent prose-h2:border-b-0 prose-h2:bg-muted/40 prose-h2:py-3 prose-h2:pr-4 prose-h2:rounded-r-lg
              prose-h3:text-xl prose-h3:mt-10 prose-h3:mb-4 prose-h3:text-accent
              prose-h4:text-lg prose-h4:font-semibold prose-h4:mt-6
              prose-p:leading-relaxed
              prose-li:leading-relaxed prose-li:my-1
              prose-ul:my-4 prose-ul:marker:text-accent
              prose-ol:my-4
              prose-strong:text-foreground prose-strong:font-semibold
              prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-a:font-medium
              prose-img:rounded-2xl prose-img:shadow-lg prose-img:w-full
              prose-blockquote:border-l-accent prose-blockquote:bg-muted/50 prose-blockquote:rounded-r-lg prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:not-italic
              prose-code:bg-muted/70 prose-code:rounded prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:font-normal prose-code:before:content-none prose-code:after:content-none
              prose-pre:bg-muted/70 prose-pre:border prose-pre:border-border prose-pre:rounded-xl
              prose-em:text-accent/90 prose-em:font-medium
              prose-hr:border-border"
            >
              <MDXRemote source={goal.content} />
            </article>
          </ScrollReveal>
        </div>
      </main>
    </PageTransition>
  );
}

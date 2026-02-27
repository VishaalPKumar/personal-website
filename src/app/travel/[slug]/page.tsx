import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PageTransition } from "@/components/page-transition";
import { ScrollReveal } from "@/components/scroll-reveal";
import { getAllContent, getContentBySlug } from "@/lib/mdx";
import type { TravelDestination } from "@/lib/types";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const destinations = getAllContent<TravelDestination>("travel");
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const trip = getContentBySlug<TravelDestination>("travel", slug);
  return {
    title: `${trip.title} | Vishaal Kumar`,
    description: `Travel notes from ${trip.title}.`,
  };
}

export default async function TravelDetailPage({ params }: Props) {
  const { slug } = await params;
  const trip = getContentBySlug<TravelDestination>("travel", slug);

  return (
    <PageTransition>
      <main>
        {/* Hero header with gradient background */}
        <div className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-[#E9C46A]/10" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E76F51]/5 rounded-full blur-3xl" />

          <div className="relative max-w-4xl mx-auto px-6">
            <Link
              href="/travel"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 bg-background/50 backdrop-blur-sm rounded-full px-4 py-2 border border-border/50"
            >
              &larr; All Trips
            </Link>

            <div className="flex items-center gap-5 mb-4">
              <div className="relative w-16 h-11 rounded-lg overflow-hidden border-2 border-background shadow-md">
                <Image
                  src={trip.flag}
                  alt={`${trip.title} flag`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
                  {trip.title}
                </h1>
                <p className="text-muted-foreground mt-2 text-lg">
                  {new Date(trip.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Photo gallery placeholder */}
        <div className="max-w-5xl mx-auto px-6 -mt-6">
          <ScrollReveal>
            <div className="bg-muted/50 border border-dashed border-border rounded-2xl p-10 text-center">
              <p className="text-muted-foreground text-lg font-medium mb-2">
                Trip Photos
              </p>
              <p className="text-muted-foreground/70 text-sm">
                Add photos to{" "}
                <code className="bg-background px-2 py-1 rounded text-xs font-mono">
                  public/images/travel/{slug}/
                </code>{" "}
                and reference them in the MDX content.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto px-6 py-16">
          <ScrollReveal>
            <article
              className="prose prose-lg prose-neutral dark:prose-invert max-w-none
              prose-headings:font-bold prose-headings:tracking-tight
              prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-6 prose-h2:pb-3 prose-h2:border-b prose-h2:border-border
              prose-h3:text-xl prose-h3:mt-10 prose-h3:mb-4 prose-h3:text-accent
              prose-h4:text-lg prose-h4:font-semibold prose-h4:mt-6
              prose-p:leading-relaxed prose-p:text-foreground/80
              prose-li:text-foreground/80 prose-li:leading-relaxed
              prose-strong:text-foreground prose-strong:font-semibold
              prose-a:text-accent prose-a:no-underline hover:prose-a:underline
              prose-img:rounded-2xl prose-img:shadow-lg
              prose-ul:my-4 prose-li:my-1"
            >
              <MDXRemote source={trip.content} />
            </article>
          </ScrollReveal>
        </div>
      </main>
    </PageTransition>
  );
}

import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PageTransition } from "@/components/page-transition";
import { Badge } from "@/components/badge";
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
    title: trip.title,
    description: `Travel notes from ${trip.title}.`,
  };
}

export default async function TravelDetailPage({ params }: Props) {
  const { slug } = await params;
  const trip = getContentBySlug<TravelDestination>("travel", slug);

  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <PageTransition>
        <Link
          href="/travel"
          className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          &larr; Back to Travel
        </Link>

        <div className="flex items-center gap-4 mb-2">
          <div className="relative w-12 h-8 rounded overflow-hidden border border-border">
            <Image
              src={trip.flag}
              alt={`${trip.title} flag`}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
          <h1 className="text-4xl font-bold">{trip.title}</h1>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-muted-foreground">
            {new Date(trip.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
            })}
          </span>
          {trip.tags?.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>

        <article className="prose prose-neutral dark:prose-invert mt-8 max-w-none">
          <MDXRemote source={trip.content} />
        </article>
      </PageTransition>
    </main>
  );
}

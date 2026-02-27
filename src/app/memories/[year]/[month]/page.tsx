import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PageTransition } from "@/components/page-transition";
import { PhotoMosaic } from "@/components/photo-mosaic";
import { getAllMemories, getMemory, getAdjacentMemory } from "@/lib/memories";

interface Params {
  year: string;
  month: string;
}

export function generateStaticParams(): Params[] {
  const memories = getAllMemories();
  return memories.map((m) => ({
    year: String(m.year),
    month: m.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { year, month } = await params;
  const memory = getMemory(year, month);
  if (!memory) return { title: "Memory Not Found" };
  return {
    title: memory.title,
    description: `Memories from ${memory.monthName} ${memory.year}`,
  };
}

export default async function MemoryMonthPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { year, month } = await params;
  const memory = getMemory(year, month);
  if (!memory) notFound();

  const allMemories = getAllMemories();
  const prev = getAdjacentMemory(allMemories, memory.year, memory.month, "prev");
  const next = getAdjacentMemory(allMemories, memory.year, memory.month, "next");

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <PageTransition>
        {/* Hero image */}
        {memory.heroImage && (
          <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden mb-8">
            <Image
              src={memory.heroImage}
              alt={memory.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                {memory.monthName} {memory.year}
              </h1>
            </div>
          </div>
        )}

        {!memory.heroImage && (
          <h1 className="text-3xl md:text-4xl font-bold mb-8">
            {memory.monthName} {memory.year}
          </h1>
        )}

        {/* Photo mosaic */}
        {memory.photos && memory.photos.length > 0 && (
          <div className="mb-10">
            <PhotoMosaic photos={memory.photos} />
          </div>
        )}

        {/* MDX body */}
        <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
          <MDXRemote source={memory.content} />
        </div>

        {/* Prev/Next navigation */}
        <div className="flex justify-between items-center border-t border-border pt-6">
          {prev ? (
            <Link
              href={`/memories/${prev.year}/${prev.slug}`}
              className="text-accent hover:underline"
            >
              &larr; {prev.monthName} {prev.year}
            </Link>
          ) : (
            <span />
          )}
          <Link
            href="/memories"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            All Memories
          </Link>
          {next ? (
            <Link
              href={`/memories/${next.year}/${next.slug}`}
              className="text-accent hover:underline"
            >
              {next.monthName} {next.year} &rarr;
            </Link>
          ) : (
            <span />
          )}
        </div>
      </PageTransition>
    </main>
  );
}

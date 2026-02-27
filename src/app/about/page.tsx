import { PageTransition } from "@/components/page-transition";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { getContentBySlug } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Vishaal Kumar.",
};

export default function AboutPage() {
  const about = getContentBySlug<{ title: string }>("", "about");

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <PageTransition>
        <SectionHeading title="About" subtitle="A little bit about me." />

        {/* Two-column layout */}
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Left: Profile photo */}
            <div className="flex justify-center md:justify-start">
              <div className="relative max-w-sm w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="/images/me.JPG"
                  alt="Vishaal Kumar"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Right: Name and bio */}
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-6">
                Vishaal Kumar
              </h1>
              <div className="prose prose-neutral dark:prose-invert max-w-none text-foreground leading-relaxed">
                <MDXRemote source={about.content} />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Quick stats */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-3 mt-12">
            {["Bloomberg", "UPenn '24", "NYC"].map((stat) => (
              <span
                key={stat}
                className="border border-border rounded-full px-4 py-2 text-sm"
              >
                {stat}
              </span>
            ))}
          </div>
        </ScrollReveal>

        {/* Social links */}
        <ScrollReveal delay={0.2}>
          <div className="mt-12">
            <h2 className="text-xl font-semibold mb-4">Connect</h2>
            <div className="flex gap-4">
              <a
                href="https://github.com/VishaalPKumar"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border rounded-lg px-5 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/vishaalpkumar"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border rounded-lg px-5 py-3 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </ScrollReveal>
      </PageTransition>
    </main>
  );
}

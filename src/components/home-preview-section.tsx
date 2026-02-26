import Link from "next/link";
import { ReactNode } from "react";
import { ScrollReveal } from "./scroll-reveal";

interface HomePreviewSectionProps {
  title: string;
  href: string;
  children: ReactNode;
}

export function HomePreviewSection({ title, href, children }: HomePreviewSectionProps) {
  return (
    <ScrollReveal>
      <section className="py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <Link href={href} className="text-accent hover:underline font-medium">
            View all &rarr;
          </Link>
        </div>
        {children}
      </section>
    </ScrollReveal>
  );
}

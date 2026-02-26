import { ScrollReveal } from "./scroll-reveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <ScrollReveal>
      <div className="mb-12">
        <h2 className="text-4xl font-bold tracking-tight">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-muted-foreground text-lg">{subtitle}</p>
        )}
      </div>
    </ScrollReveal>
  );
}

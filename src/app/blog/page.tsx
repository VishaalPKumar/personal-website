import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";

export const metadata = {
  title: "Blog | Vishaal Kumar",
};

export default function BlogPage() {
  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-6 pt-24 pb-16">
        <SectionHeading title="Blog" subtitle="Thoughts, learnings, and stories." />
        <p className="text-muted-foreground text-lg">Coming soon...</p>
      </div>
    </PageTransition>
  );
}

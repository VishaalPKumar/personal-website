import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { BlogList } from "@/components/blog-list";
import { getAllContent } from "@/lib/mdx";
import type { BlogPost } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts, learnings, and stories.",
};

export default function BlogPage() {
  const posts = getAllContent<BlogPost>("blog").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const allTags = [...new Set(posts.flatMap((post) => post.tags ?? []))];

  if (posts.length === 0) {
    return (
      <PageTransition>
        <div className="max-w-4xl mx-auto px-6 pt-24 pb-16">
          <SectionHeading title="Blog" subtitle="Thoughts, learnings, and stories." />
          <p className="text-muted-foreground">No posts yet. Check back soon.</p>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-6 pt-24 pb-16">
        <SectionHeading title="Blog" subtitle="Thoughts, learnings, and stories." />
        <BlogList posts={posts} allTags={allTags} />
      </div>
    </PageTransition>
  );
}

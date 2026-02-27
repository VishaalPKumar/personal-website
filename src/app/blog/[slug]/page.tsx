import { PageTransition } from "@/components/page-transition";
import { getAllContent, getContentBySlug } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  content: string;
}

export async function generateStaticParams() {
  const posts = getAllContent<BlogPost>("blog");
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const post = getContentBySlug<BlogPost>("blog", slug);
    return { title: `${post.title} | Vishaal Kumar` };
  } catch {
    return { title: "Blog | Vishaal Kumar" };
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getContentBySlug<BlogPost>("blog", slug);

  return (
    <PageTransition>
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/blog" className="text-sm text-accent hover:underline">
          &larr; Back to Blog
        </Link>
        <h1 className="text-4xl font-bold tracking-tight mt-8">{post.title}</h1>
        <p className="text-muted-foreground mt-2">{post.date}</p>
        <article className="prose prose-neutral dark:prose-invert mt-8">
          <MDXRemote source={post.content} />
        </article>
      </div>
    </PageTransition>
  );
}

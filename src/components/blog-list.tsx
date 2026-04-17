"use client";

import Link from "next/link";
import { useState } from "react";
import type { BlogPost } from "@/lib/types";

function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

interface BlogListProps {
  posts: BlogPost[];
  allTags: string[];
}

export function BlogList({ posts, allTags }: BlogListProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? posts.filter((post) => post.tags?.includes(activeTag))
    : posts;

  return (
    <div>
      {allTags.length >= 2 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveTag(null)}
            className={`border rounded-full px-3 py-1 text-sm transition-colors ${
              activeTag === null
                ? "bg-accent text-white border-accent"
                : "border-border text-muted-foreground hover:text-foreground hover:border-accent"
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`border rounded-full px-3 py-1 text-sm transition-colors ${
                activeTag === tag
                  ? "bg-accent text-white border-accent"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-accent"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-border">
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="flex items-baseline justify-between gap-6 py-5 group -mx-4 px-4 rounded-lg hover:bg-muted/30 transition-colors"
          >
            <div className="min-w-0">
              <h3 className="font-semibold group-hover:text-accent transition-colors">
                {post.title}
              </h3>
              {post.description && (
                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
                  {post.description}
                </p>
              )}
            </div>
            <div className="text-right flex-shrink-0 text-sm text-muted-foreground">
              <p>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
              <p>{readingTime(post.content)} min read</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "content");

export function getContentFiles(subdir: string): string[] {
  const dir = path.join(contentDir, subdir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .filter((f) => !f.startsWith("_"));
}

export function getContentBySlug<T>(
  subdir: string,
  slug: string
): T & { content: string; slug: string } {
  const mdxPath = path.join(contentDir, subdir, `${slug}.mdx`);
  const mdPath = path.join(contentDir, subdir, `${slug}.md`);
  const fullPath = fs.existsSync(mdxPath) ? mdxPath : mdPath;
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  return { ...data, slug, content } as T & { content: string; slug: string };
}

export function getAllContent<T>(
  subdir: string
): (T & { content: string; slug: string })[] {
  const files = getContentFiles(subdir);
  return files.map((file) => {
    const slug = file.replace(/\.mdx?$/, "");
    return getContentBySlug<T>(subdir, slug);
  });
}

export function getNestedContentFiles(subdir: string): string[] {
  const dir = path.join(contentDir, subdir);
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  
  function walk(currentDir: string, prefix: string) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        walk(path.join(currentDir, entry.name), `${prefix}${entry.name}/`);
      } else if (
        (entry.name.endsWith(".mdx") || entry.name.endsWith(".md")) &&
        !entry.name.startsWith("_")
      ) {
        results.push(`${prefix}${entry.name}`);
      }
    }
  }
  
  walk(dir, "");
  return results;
}

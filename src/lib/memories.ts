import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Memory } from "./types";

const memoriesDir = path.join(process.cwd(), "content", "memories");

export function getAllMemories(): Memory[] {
  if (!fs.existsSync(memoriesDir)) return [];

  const memories: Memory[] = [];
  const years = fs
    .readdirSync(memoriesDir)
    .filter((f) => fs.statSync(path.join(memoriesDir, f)).isDirectory());

  for (const year of years) {
    const yearDir = path.join(memoriesDir, year);
    const files = fs.readdirSync(yearDir).filter((f) => f.endsWith(".mdx"));
    for (const file of files) {
      const raw = fs.readFileSync(path.join(yearDir, file), "utf8");
      const { data, content } = matter(raw);
      memories.push({
        slug: file.replace(".mdx", ""),
        ...data,
        content,
      } as Memory);
    }
  }

  return memories.sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year;
    return b.month - a.month;
  });
}

export function getMemory(year: string, month: string): Memory | null {
  const filePath = path.join(memoriesDir, year, `${month}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug: month,
    ...data,
    content,
  } as Memory;
}

export function getAdjacentMemory(
  memories: Memory[],
  currentYear: number,
  currentMonth: number,
  direction: "prev" | "next"
): Memory | null {
  if (direction === "prev") {
    // Find the memory with the largest (year, month) that is less than current
    return (
      memories
        .filter(
          (m) =>
            m.year < currentYear ||
            (m.year === currentYear && m.month < currentMonth)
        )
        .sort((a, b) => {
          if (a.year !== b.year) return b.year - a.year;
          return b.month - a.month;
        })[0] ?? null
    );
  } else {
    // Find the memory with the smallest (year, month) that is greater than current
    return (
      memories
        .filter(
          (m) =>
            m.year > currentYear ||
            (m.year === currentYear && m.month > currentMonth)
        )
        .sort((a, b) => {
          if (a.year !== b.year) return a.year - b.year;
          return a.month - b.month;
        })[0] ?? null
    );
  }
}

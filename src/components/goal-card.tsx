"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "./badge";
import type { Goal } from "@/lib/types";

const categoryColors: Record<string, string> = {
  project: "#264653",
  travel: "#2A9D8F",
  learning: "#E9C46A",
  fitness: "#cbf3f0",
  experience: "#E76F51",
};

const categoryTextColors: Record<string, string> = {
  learning: "#000",
  fitness: "#000",
};

const statusBorderColors: Record<Goal["status"], string> = {
  "to do": "#babec5",
  "in progress": "#92b0e8",
  completed: "#50C878",
};

interface GoalCardProps {
  goal: Goal;
}

export function GoalCard({ goal }: GoalCardProps) {
  const borderColor = statusBorderColors[goal.status];

  // Strip markdown formatting for a plain-text preview
  const plainContent = goal.content
    .replace(/^---[\s\S]*?---/, "")
    .replace(/[#*_~`>\-]/g, "")
    .trim();

  const truncated =
    plainContent.length > 140
      ? plainContent.slice(0, 140) + "..."
      : plainContent;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="transition-shadow duration-200 hover:shadow-md"
    >
      <Link
        href={`/goals/${goal.slug}`}
        className="block rounded-lg border border-border bg-background p-4"
        style={{ borderLeftWidth: "4px", borderLeftColor: borderColor }}
      >
        <h3 className="font-semibold">{goal.title}</h3>
        {goal.location && (
          <p className="mt-1 text-sm text-muted-foreground">{goal.location}</p>
        )}
        <p className="mt-1 text-sm text-muted-foreground">
          {new Date(goal.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </p>

        {goal.categories.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {goal.categories.map((cat) => (
              <Badge
                key={cat}
                label={cat.charAt(0).toUpperCase() + cat.slice(1)}
                color={categoryColors[cat] ?? "#666"}
                textColor={categoryTextColors[cat] ?? "#fff"}
              />
            ))}
          </div>
        )}

        {truncated && (
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {truncated}
          </p>
        )}
      </Link>
    </motion.div>
  );
}

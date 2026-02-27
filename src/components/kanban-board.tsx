"use client";

import { GoalCard } from "./goal-card";
import { ScrollReveal } from "./scroll-reveal";
import type { Goal } from "@/lib/types";

const columns: { key: Goal["status"]; label: string; dotColor: string }[] = [
  { key: "to do", label: "To Do", dotColor: "#babec5" },
  { key: "in progress", label: "In Progress", dotColor: "#92b0e8" },
  { key: "completed", label: "Completed", dotColor: "#50C878" },
];

interface KanbanBoardProps {
  grouped: Record<Goal["status"], Goal[]>;
}

export function KanbanBoard({ grouped }: KanbanBoardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {columns.map((col) => {
        const goals = grouped[col.key] ?? [];
        return (
          <div key={col.key}>
            <div className="flex items-center gap-2 mb-4">
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ backgroundColor: col.dotColor }}
              />
              <h3 className="text-lg font-semibold">{col.label}</h3>
              <span className="ml-auto text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                {goals.length}
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {goals.map((goal, i) => (
                <ScrollReveal key={goal.slug} delay={i * 0.08}>
                  <GoalCard goal={goal} />
                </ScrollReveal>
              ))}
              {goals.length === 0 && (
                <p className="text-sm text-muted-foreground italic">
                  No goals yet.
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

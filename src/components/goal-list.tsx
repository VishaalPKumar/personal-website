"use client";

import { motion } from "framer-motion";
import type { Goal } from "@/lib/types";

const STATUS_LABELS: Record<Goal["status"], string> = {
  "in progress": "In progress",
  "to do": "To do",
  completed: "Completed",
};

const STATUS_DOT_CLASS: Record<Goal["status"], string> = {
  "in progress": "bg-accent",
  "to do": "bg-muted-foreground/40",
  completed: "bg-green-500",
};

const STATUS_ORDER: Goal["status"][] = ["in progress", "to do", "completed"];

interface GoalListProps {
  grouped: Record<Goal["status"], Goal[]>;
}

export function GoalList({ grouped }: GoalListProps) {
  return (
    <div className="flex flex-col gap-12">
      {STATUS_ORDER.map((status) => {
        const goals = grouped[status];
        if (goals.length === 0) return null;

        return (
          <div key={status}>
            <div className="flex items-center gap-3 pb-3 border-b border-border mb-4">
              <span className="font-bold text-lg">{STATUS_LABELS[status]}</span>
              <span className="bg-accent/10 text-accent border border-accent/20 rounded-full px-2.5 py-0.5 text-xs font-semibold">
                {goals.length}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {goals.map((goal, i) => (
                <motion.div
                  key={goal.slug}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.35, ease: "easeOut" }}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg bg-muted/40 hover:bg-muted/70 transition-colors"
                >
                  <span
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${STATUS_DOT_CLASS[status]}`}
                  />
                  <span className="flex-1 font-medium text-sm">{goal.title}</span>
                  {goal.categories[0] && (
                    <span className="text-xs text-muted-foreground capitalize">
                      {goal.categories[0]}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { KanbanBoard } from "@/components/kanban-board";
import { getAllContent } from "@/lib/mdx";
import type { Goal } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Goals",
  description: "Things I want to do, am working on, and have accomplished.",
};

export default function GoalsPage() {
  const allGoals = getAllContent<Goal>("goals");

  const grouped: Record<Goal["status"], Goal[]> = {
    "to do": [],
    "in progress": [],
    completed: [],
  };

  for (const goal of allGoals) {
    const status = goal.status ?? "to do";
    grouped[status].push(goal);
  }

  // Sort each column by date descending
  for (const key of Object.keys(grouped) as Goal["status"][]) {
    grouped[key].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 pt-24 pb-16">
      <PageTransition>
        <SectionHeading
          title="Goals"
          subtitle="Things I want to do, am working on, and have accomplished."
        />
        <KanbanBoard grouped={grouped} />
      </PageTransition>
    </main>
  );
}

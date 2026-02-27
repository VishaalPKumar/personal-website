"use client";

import { useState } from "react";
import { YearSelector } from "./year-selector";
import { MemoryMonthCard } from "./memory-month-card";
import { ScrollReveal } from "./scroll-reveal";
import type { Memory } from "@/lib/types";

const MONTHS = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

interface MemoriesViewProps {
  memories: Memory[];
  years: number[];
}

export function MemoriesView({ memories, years }: MemoriesViewProps) {
  const [activeYear, setActiveYear] = useState(years[0] ?? new Date().getFullYear());

  const memoriesForYear = memories.filter((m) => m.year === activeYear);

  function getMemoryForMonth(monthIndex: number): Memory | undefined {
    return memoriesForYear.find((m) => m.month === monthIndex + 1);
  }

  return (
    <div>
      <div className="mb-8">
        <YearSelector
          years={years}
          activeYear={activeYear}
          onYearChange={setActiveYear}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MONTHS.map((monthName, i) => (
          <ScrollReveal key={`${activeYear}-${monthName}`} delay={i * 0.03}>
            <MemoryMonthCard
              year={activeYear}
              monthIndex={i}
              monthName={monthName}
              memory={getMemoryForMonth(i)}
            />
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

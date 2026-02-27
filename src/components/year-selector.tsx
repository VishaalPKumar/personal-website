"use client";

interface YearSelectorProps {
  years: number[];
  activeYear: number;
  onYearChange: (year: number) => void;
}

export function YearSelector({ years, activeYear, onYearChange }: YearSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {years.map((year) => (
        <button
          key={year}
          onClick={() => onYearChange(year)}
          className={`rounded-full px-4 py-2 font-medium transition-colors ${
            year === activeYear
              ? "bg-accent text-white"
              : "bg-muted text-muted-foreground hover:bg-accent/20"
          }`}
        >
          {year}
        </button>
      ))}
    </div>
  );
}

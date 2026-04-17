"use client";

import { ScrollReveal } from "./scroll-reveal";
import type { Experience, Degree } from "@/lib/types";

function formatYear(dateStr: string): string {
  return new Date(dateStr + "T00:00:00").getFullYear().toString();
}

function DateRange({ startDate, endDate }: { startDate?: string; endDate?: string }) {
  if (!startDate) return null;
  const start = formatYear(startDate);
  const end = endDate ? formatYear(endDate) : "Now";
  const isCurrent = !endDate;

  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-sm text-muted-foreground tabular-nums leading-none">
        {start}
      </span>
      {start !== end && (
        <span className={`font-mono text-sm tabular-nums leading-none ${isCurrent ? "text-accent font-medium" : "text-muted-foreground"}`}>
          {end}
        </span>
      )}
    </div>
  );
}

function TechChip({ label }: { label: string }) {
  return (
    <span className="px-2 py-0.5 text-xs font-mono rounded bg-muted text-muted-foreground">
      {label}
    </span>
  );
}

function WorkExperienceEntry({ entry, index }: { entry: Experience; index: number }) {
  const hasAccomplishments = entry.accomplishments && entry.accomplishments.length > 0;
  const hasTechStack = entry.techStack && entry.techStack.length > 0;
  const isCurrent = !entry.endDate;

  return (
    <ScrollReveal delay={index * 0.08}>
      <div className="group flex gap-8 py-10 -mx-4 px-4 rounded-xl transition-colors duration-200 hover:bg-muted/40">
        {/* Left: date column */}
        <div className="w-14 shrink-0 pt-1">
          <DateRange startDate={entry.startDate} endDate={entry.endDate} />
        </div>

        {/* Right: content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-tight leading-none">
                {entry.company}
              </h3>
              <p className="text-sm text-muted-foreground mt-1.5">
                {entry.role}
                {entry.location && (
                  <span className="before:content-['·'] before:mx-1.5 before:opacity-40">
                    {entry.location}
                  </span>
                )}
              </p>
            </div>
            {isCurrent && (
              <span className="shrink-0 flex items-center gap-1.5 text-xs text-accent font-medium mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                Current
              </span>
            )}
          </div>

          {hasTechStack && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {entry.techStack!.map((tech) => (
                <TechChip key={tech} label={tech} />
              ))}
            </div>
          )}

          {hasAccomplishments && (
            <ul className="mt-4 space-y-2.5">
              {entry.accomplishments!.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                  <span className="text-accent/60 shrink-0 select-none mt-px">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
}

function EducationEntry({ entry, index }: { entry: Experience; index: number }) {
  const degrees: Degree[] =
    (entry.degrees ?? (entry as unknown as Record<string, unknown>).degree as Degree[] | undefined) ?? [];
  const hasAwards = entry.awards && entry.awards.length > 0;
  const hasActivities = entry.activities && entry.activities.length > 0;

  // Use the latest degree date for the date column
  const latestDate = degrees.at(-1)?.date;
  const earliestDate = degrees[0]?.date;

  return (
    <ScrollReveal delay={index * 0.08}>
      <div className="group flex gap-8 py-10 -mx-4 px-4 rounded-xl transition-colors duration-200 hover:bg-muted/40">
        {/* Left: date column */}
        <div className="w-14 shrink-0 pt-1">
          <DateRange startDate={earliestDate} endDate={latestDate} />
        </div>

        {/* Right: content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-semibold tracking-tight leading-none">
            {entry.institution}
          </h3>
          {entry.location && (
            <p className="text-sm text-muted-foreground mt-1.5">{entry.location}</p>
          )}

          {degrees.length > 0 && (
            <div className="mt-4 space-y-4">
              {degrees.map((deg, i) => (
                <div key={i}>
                  <p className="text-sm font-medium">{deg.name}</p>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-sm text-muted-foreground">
                    {deg.major && <span>Major: {deg.major}</span>}
                    {deg.minor && <span>Minor: {deg.minor}</span>}
                    {deg.gpa && (
                      <span className="font-mono tabular-nums">GPA: {deg.gpa}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {hasAwards && (
            <div className="mt-5">
              <p className="text-xs uppercase tracking-widest text-muted-foreground/60 mb-2">
                Awards
              </p>
              <ul className="space-y-1.5">
                {entry.awards!.map((award, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="text-accent/60 shrink-0 select-none mt-px">—</span>
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasActivities && (
            <div className="mt-5">
              <p className="text-xs uppercase tracking-widest text-muted-foreground/60 mb-2">
                Activities
              </p>
              <ul className="space-y-1.5">
                {entry.activities!.map((activity, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="text-accent/60 shrink-0 select-none mt-px">—</span>
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
}

interface ExperienceTimelineProps {
  entries: Experience[];
  type: "work-experience" | "education";
}

export function ExperienceTimeline({ entries, type }: ExperienceTimelineProps) {
  return (
    <div className="divide-y divide-border">
      {entries.map((entry, index) =>
        type === "work-experience" ? (
          <WorkExperienceEntry key={entry.slug} entry={entry} index={index} />
        ) : (
          <EducationEntry key={entry.slug} entry={entry} index={index} />
        )
      )}
    </div>
  );
}

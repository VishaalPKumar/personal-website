"use client";

import { ScrollReveal } from "./scroll-reveal";
import { Badge } from "./badge";
import type { Experience, Degree } from "@/lib/types";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function formatDateRange(startDate?: string, endDate?: string): string {
  if (!startDate) return "";
  const start = formatDate(startDate);
  const end = endDate ? formatDate(endDate) : "Present";
  return `${start} — ${end}`;
}

function TimelineDot() {
  return (
    <div className="absolute left-0 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-accent border-2 border-accent" />
  );
}

function WorkExperienceEntry({ entry, index }: { entry: Experience; index: number }) {
  const hasAccomplishments = entry.accomplishments && entry.accomplishments.length > 0;
  const hasTechStack = entry.techStack && entry.techStack.length > 0;

  return (
    <ScrollReveal delay={index * 0.1}>
      <div className="relative pl-8 pb-10">
        <TimelineDot />
        <div>
          <h3 className="text-xl font-bold">{entry.company}</h3>
          <div className="flex flex-wrap items-center gap-x-2 text-muted-foreground mt-1">
            {entry.role && <span>{entry.role}</span>}
            {entry.role && entry.location && <span>·</span>}
            {entry.location && <span>{entry.location}</span>}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {formatDateRange(entry.startDate, entry.endDate)}
          </p>

          {hasTechStack && (
            <div className="flex flex-wrap gap-2 mt-3">
              {entry.techStack!.map((tech) => (
                <Badge key={tech} label={tech} />
              ))}
            </div>
          )}

          {hasAccomplishments && (
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground list-disc list-outside ml-4">
              {entry.accomplishments!.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
}

function EducationEntry({ entry, index }: { entry: Experience; index: number }) {
  // Handle both "degree" and "degrees" field names from frontmatter
  const degrees: Degree[] =
    (entry.degrees ?? (entry as unknown as Record<string, unknown>).degree as Degree[] | undefined) ?? [];
  const hasAwards = entry.awards && entry.awards.length > 0;
  const hasActivities = entry.activities && entry.activities.length > 0;

  return (
    <ScrollReveal delay={index * 0.1}>
      <div className="relative pl-8 pb-10">
        <TimelineDot />
        <div>
          <h3 className="text-xl font-bold">{entry.institution}</h3>
          {entry.location && (
            <p className="text-muted-foreground mt-1">{entry.location}</p>
          )}

          {degrees.length > 0 && (
            <div className="mt-3 space-y-3">
              {degrees.map((deg, i) => (
                <div key={i} className="text-sm">
                  <p className="font-medium">{deg.name}</p>
                  <div className="text-muted-foreground space-y-0.5 mt-0.5">
                    {deg.major && <p>Major: {deg.major}</p>}
                    {deg.minor && <p>Minor: {deg.minor}</p>}
                    {deg.gpa && <p>GPA: {deg.gpa}</p>}
                    {deg.date && <p>{formatDate(deg.date)}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}

          {hasAwards && (
            <div className="mt-4">
              <h4 className="text-sm font-semibold mb-1">Awards</h4>
              <ul className="text-sm text-muted-foreground list-disc list-outside ml-4 space-y-0.5">
                {entry.awards!.map((award, i) => (
                  <li key={i}>{award}</li>
                ))}
              </ul>
            </div>
          )}

          {hasActivities && (
            <div className="mt-4">
              <h4 className="text-sm font-semibold mb-1">Activities</h4>
              <ul className="text-sm text-muted-foreground list-disc list-outside ml-4 space-y-0.5">
                {entry.activities!.map((activity, i) => (
                  <li key={i}>{activity}</li>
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
    <div className="relative border-l-2 border-border ml-1.5">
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

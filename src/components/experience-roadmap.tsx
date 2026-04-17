"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import type { Experience, Degree } from "@/lib/types";

// ── Logo resolution ───────────────────────────────────────────────────────────

const LOGO_DOMAINS: Record<string, string> = {
  bloomberg: "/images/logos/bloomberg.png",
  amazon: "/images/logos/amazon.png",
  "c3 ai": "/images/logos/c3.png",
  "university of pennsylvania": "/images/logos/upenn.png",
};

// Brand accent colors per company (subtle tint for the expanded card)
const BRAND_COLORS: Record<string, string> = {
  bloomberg: "#ff6600",
  amazon: "#ff9900",
  "c3 ai": "#0066ff",
  "university of pennsylvania": "#011F5B",
};

function resolveLogoUrl(name: string): string | null {
  const key = name.toLowerCase();
  for (const [k, path] of Object.entries(LOGO_DOMAINS)) {
    if (key.includes(k)) return path;
  }
  return null;
}

function resolveBrandColor(name: string): string {
  const key = name.toLowerCase();
  for (const [k, color] of Object.entries(BRAND_COLORS)) {
    if (key.includes(k)) return color;
  }
  return "var(--accent)";
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function formatMonthYear(dateStr: string): string {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

function formatDateRange(startDate?: string, endDate?: string): string {
  if (!startDate) return "";

  const start = formatMonthYear(startDate);
  const end = endDate ? formatMonthYear(endDate) : "Now";
  return start === end ? start : `${start} — ${end}`;
}

function getDegreeDateRange(degree: Degree): string {
  if (degree.startDate) {
    return formatDateRange(degree.startDate, degree.date);
  }

  return degree.date ? formatMonthYear(degree.date) : "";
}

// ── Shared primitives ─────────────────────────────────────────────────────────

function LogoCircle({
  name,
  isCurrent,
  brandColor,
}: {
  name: string;
  isCurrent: boolean;
  brandColor: string;
}) {
  const [error, setError] = useState(false);
  const url = resolveLogoUrl(name);

  return (
    <div className="relative shrink-0">
      {/* Outer glow ring for current role */}
      {isCurrent && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{ boxShadow: `0 0 0 4px ${brandColor}30` }}
          animate={{ boxShadow: [`0 0 0 4px ${brandColor}20`, `0 0 0 8px ${brandColor}10`, `0 0 0 4px ${brandColor}20`] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <div
        className="relative w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden bg-background border-2 transition-all duration-300"
        style={{ borderColor: isCurrent ? brandColor : "var(--border-color)" }}
      >
        {url && !error ? (
          <img
            src={url}
            alt={`${name} logo`}
            className={`object-contain ${name.toLowerCase().includes("pennsylvania") ? "w-11 h-11" : "w-8 h-8"}`}
            onError={() => setError(true)}
          />
        ) : (
          <span className="text-xs font-bold text-muted-foreground">
            {getInitials(name)}
          </span>
        )}
      </div>
      {/* "Now" dot */}
      {isCurrent && (
        <span
          className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-background animate-pulse"
          style={{ backgroundColor: brandColor }}
        />
      )}
    </div>
  );
}

function TechChip({ label }: { label: string }) {
  return (
    <span className="px-2.5 py-1 text-xs font-mono rounded-lg bg-muted text-muted-foreground hover:text-foreground transition-colors">
      {label}
    </span>
  );
}

// ── Animated path segment between entries ─────────────────────────────────────

function PathSegment() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="flex justify-center w-14 shrink-0 py-1" style={{ minHeight: 40 }}>
      <svg width="2" height="100%" className="w-0.5 h-full overflow-visible">
        <motion.line
          x1="1" y1="0" x2="1" y2="100%"
          stroke="var(--border-color)"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{ height: "100%" }}
        />
      </svg>
    </div>
  );
}

// ── Work experience entry ─────────────────────────────────────────────────────

function WorkEntry({
  entry,
  isExpanded,
  onToggle,
  isLast,
  defaultOpen,
}: {
  entry: Experience;
  isExpanded: boolean;
  onToggle: () => void;
  isLast: boolean;
  defaultOpen: boolean;
}) {
  const isCurrent = !entry.endDate;
  const brandColor = resolveBrandColor(entry.company ?? "");
  const dateRange = formatDateRange(entry.startDate, entry.endDate);
  const hasTech = (entry.techStack?.length ?? 0) > 0;
  const hasAccomplishments = (entry.accomplishments?.length ?? 0) > 0;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <motion.div
        className="flex items-stretch gap-0"
        initial={{ opacity: 0, x: -16 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Left column: logo */}
        <div className="flex flex-col items-center w-14 shrink-0 pt-1">
          <LogoCircle name={entry.company ?? ""} isCurrent={isCurrent} brandColor={brandColor} />
        </div>

        {/* Horizontal connector */}
        <div className="w-4 shrink-0 flex items-start pt-[1.6rem]">
          <div className="w-full h-px bg-border" />
        </div>

        {/* Card */}
        <div className="flex-1 min-w-0 mb-3">
          <button
            onClick={onToggle}
            className="group w-full text-left"
            aria-expanded={isExpanded}
          >
            <div
              className="rounded-2xl border transition-all duration-300 overflow-hidden"
              style={{
                borderColor: isExpanded ? `${brandColor}40` : "var(--border-color)",
                background: isExpanded
                  ? `linear-gradient(135deg, ${brandColor}08 0%, transparent 60%)`
                  : undefined,
              }}
            >
              {/* Always-visible header */}
              <div className="flex items-start justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-semibold tracking-tight leading-none">
                      {entry.company}
                    </h3>
                    {isCurrent && (
                      <span
                        className="text-xs font-medium px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: `${brandColor}20`, color: brandColor }}
                      >
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {entry.role}
                    {entry.location && (
                      <span className="text-muted-foreground/50 before:content-['·'] before:mx-1.5">
                        {entry.location}
                      </span>
                    )}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  {dateRange && (
                    <p className="font-mono text-xs text-muted-foreground tabular-nums">
                      {dateRange}
                    </p>
                  )}
                  <motion.span
                    className="block text-xs text-muted-foreground/40 mt-1"
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    ▾
                  </motion.span>
                </div>
              </div>

              {/* Expandable details */}
              <AnimatePresence initial={!defaultOpen}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1">
                      <div
                        className="h-px w-full mb-4"
                        style={{ background: `linear-gradient(to right, ${brandColor}30, transparent)` }}
                      />

                      {hasTech && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {entry.techStack!.map((t) => (
                            <TechChip key={t} label={t} />
                          ))}
                        </div>
                      )}

                      {hasAccomplishments ? (
                        <ul className="space-y-2.5">
                          {entry.accomplishments!.map((item, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.06, duration: 0.3 }}
                              className="flex gap-3 text-sm text-muted-foreground leading-relaxed"
                            >
                              <span className="shrink-0 mt-0.5" style={{ color: `${brandColor}80` }}>—</span>
                              {item}
                            </motion.li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-muted-foreground/40 italic">Details coming soon.</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </button>
        </div>
      </motion.div>

      {/* Path segment to next entry */}
      {!isLast && (
        <div className="flex items-stretch gap-0">
          <PathSegment />
          <div className="flex-1" />
        </div>
      )}
    </div>
  );
}

// ── Education entry ───────────────────────────────────────────────────────────

function EducationEntry({
  entry,
  isExpanded,
  onToggle,
  defaultOpen,
}: {
  entry: Experience;
  isExpanded: boolean;
  onToggle: () => void;
  defaultOpen: boolean;
}) {
  const brandColor = resolveBrandColor(entry.institution ?? "");
  const degrees: Degree[] =
    (entry.degrees ??
      (entry as unknown as Record<string, unknown>).degree as Degree[] | undefined) ?? [];
  const hasAwards = (entry.awards?.length ?? 0) > 0;
  const hasActivities = (entry.activities?.length ?? 0) > 0;

  const datedDegrees = degrees
    .flatMap((degree) => [degree.startDate, degree.date])
    .filter((date): date is string => Boolean(date))
    .sort();
  const degreeRange =
    datedDegrees.length > 0
      ? formatDateRange(datedDegrees[0], datedDegrees[datedDegrees.length - 1])
      : "";

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <motion.div
        className="flex items-stretch gap-0"
        initial={{ opacity: 0, x: -16 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Left column: logo */}
        <div className="flex flex-col items-center w-14 shrink-0 pt-1">
          <LogoCircle name={entry.institution ?? ""} isCurrent={false} brandColor={brandColor} />
        </div>

        {/* Horizontal connector */}
        <div className="w-4 shrink-0 flex items-start pt-[1.6rem]">
          <div className="w-full h-px bg-border" />
        </div>

        {/* Card */}
        <div className="flex-1 min-w-0">
          <button
            onClick={onToggle}
            className="w-full text-left"
            aria-expanded={isExpanded}
          >
            <div
              className="rounded-2xl border transition-all duration-300 overflow-hidden"
              style={{
                borderColor: isExpanded ? `${brandColor}50` : "var(--border-color)",
                background: isExpanded
                  ? `linear-gradient(135deg, ${brandColor}08 0%, transparent 60%)`
                  : undefined,
              }}
            >
              {/* Always-visible header */}
              <div className="flex items-start justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold tracking-tight leading-none">
                    {entry.institution}
                  </h3>
                  {entry.location && (
                    <p className="text-sm text-muted-foreground mt-1">{entry.location}</p>
                  )}
                </div>
                <div className="shrink-0 text-right">
                  {degreeRange && (
                    <p className="font-mono text-xs text-muted-foreground tabular-nums">
                      {degreeRange}
                    </p>
                  )}
                  <motion.span
                    className="block text-xs text-muted-foreground/40 mt-1"
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    ▾
                  </motion.span>
                </div>
              </div>

              {/* Expandable details */}
              <AnimatePresence initial={!defaultOpen}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1">
                      <div
                        className="h-px w-full mb-4"
                        style={{ background: `linear-gradient(to right, ${brandColor}40, transparent)` }}
                      />

                      {degrees.length > 0 && (
                        <div className="space-y-4 mb-5">
                          {degrees.map((deg, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.08 }}
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                                <p className="text-sm font-medium">{deg.name}</p>
                                {getDegreeDateRange(deg) && (
                                  <p className="font-mono text-xs text-muted-foreground tabular-nums">
                                    {getDegreeDateRange(deg)}
                                  </p>
                                )}
                              </div>
                              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                                {deg.major && <span>Major: {deg.major}</span>}
                                {deg.minor && <span>Minor: {deg.minor}</span>}
                                {deg.gpa && (
                                  <span className="font-mono tabular-nums">
                                    GPA:{" "}
                                    <span className="text-foreground font-semibold">{deg.gpa}</span>
                                  </span>
                                )}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {hasAwards && (
                        <div className="mb-4">
                          <p className="text-xs uppercase tracking-widest text-muted-foreground/50 mb-2">
                            Awards
                          </p>
                          <ul className="space-y-1.5">
                            {entry.awards!.map((award, i) => (
                              <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="flex gap-3 text-sm text-muted-foreground"
                              >
                                <span className="shrink-0" style={{ color: `${brandColor}80` }}>—</span>
                                {award}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {hasActivities && (
                        <div>
                          <p className="text-xs uppercase tracking-widest text-muted-foreground/50 mb-2">
                            Activities
                          </p>
                          <ul className="space-y-1.5">
                            {entry.activities!.map((activity, i) => (
                              <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="flex gap-3 text-sm text-muted-foreground"
                              >
                                <span className="shrink-0" style={{ color: `${brandColor}80` }}>—</span>
                                {activity}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  );
}

// ── Public API ────────────────────────────────────────────────────────────────

interface ExperienceRoadmapProps {
  workEntries: Experience[];
  educationEntries: Experience[];
}

export function ExperienceRoadmap({ workEntries, educationEntries }: ExperienceRoadmapProps) {
  // Default: first work entry (current role) and first education entry open
  const [expandedWork, setExpandedWork] = useState<number | null>(0);
  const [expandedEdu, setExpandedEdu] = useState<number | null>(0);

  return (
    <div className="space-y-16">
      {/* Work section */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs text-muted-foreground/40 tabular-nums">01</span>
          <div className="h-px flex-1 bg-border" />
          <span className="text-2xl font-semibold tracking-tight">Work</span>
        </div>

        <div>
          {workEntries.map((entry, i) => (
            <WorkEntry
              key={entry.slug}
              entry={entry}
              isExpanded={expandedWork === i}
              onToggle={() => setExpandedWork(expandedWork === i ? null : i)}
              isLast={i === workEntries.length - 1}
              defaultOpen={i === 0}
            />
          ))}
        </div>
      </section>

      {/* Education section */}
      <section>
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs text-muted-foreground/40 tabular-nums">02</span>
          <div className="h-px flex-1 bg-border" />
          <span className="text-2xl font-semibold tracking-tight">Education</span>
        </div>

        <div>
          {educationEntries.map((entry, i) => (
            <EducationEntry
              key={entry.slug}
              entry={entry}
              isExpanded={expandedEdu === i}
              onToggle={() => setExpandedEdu(expandedEdu === i ? null : i)}
              defaultOpen={i === 0}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

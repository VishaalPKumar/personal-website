import type { TravelDestination, TravelSummary } from "@/lib/types";

const SECTION_HEADINGS = new Set([
  "places visited",
  "notable restaurants",
  "things we did",
  "tried",
]);

function cleanHeading(raw: string): string {
  return raw
    .replace(/^\d+\.\s*/, "")
    .replace(/^day trip to\s+/i, "")
    .trim();
}

function isUsefulCityHeading(heading: string): boolean {
  const normalized = heading.toLowerCase();
  if (!normalized) return false;
  if (SECTION_HEADINGS.has(normalized)) return false;
  if (normalized.includes("restaurant")) return false;
  if (normalized.includes("things we did")) return false;
  return true;
}

export function getCountryName(countryCode?: string, fallback?: string): string {
  if (countryCode) {
    const displayNames = new Intl.DisplayNames(["en"], { type: "region" });
    const resolved = displayNames.of(countryCode);
    if (resolved) return resolved;
  }

  return fallback ?? "Unknown";
}

export function extractVisitedCities(
  content: string,
  tripTitle: string,
  countryName: string
): string[] {
  const matches = Array.from(content.matchAll(/^#{2,4}\s+(.+)$/gm));
  const headings = matches
    .map((match) => cleanHeading(match[1] ?? ""))
    .filter(isUsefulCityHeading);

  const uniqueHeadings = headings.filter(
    (heading, index) => headings.indexOf(heading) === index
  );

  if (uniqueHeadings.length > 0) return uniqueHeadings;

  if (tripTitle !== countryName) {
    return [tripTitle];
  }

  return [];
}

export function getTravelYear(date: string): string {
  return date.slice(0, 4);
}

export function getTravelTabLabel(trip: TravelDestination): string {
  if (trip.visitLabel === "Pre-2017") {
    return "Pre-2017";
  }

  return getTravelYear(trip.date);
}

export function formatTravelVisitLabel(date: string): string {
  const [year, month] = date.split("-").map(Number);
  const safeDate = new Date(Date.UTC(year, (month || 1) - 1, 1, 12));

  return safeDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function getTravelSortValue(date: string): number {
  const [year, month = "1", day = "1"] = date.split("-");
  return Number(`${year}${month.padStart(2, "0")}${day.padStart(2, "0")}`);
}

export function getTravelTabSortValue(label: string): number {
  if (label === "Pre-2017") {
    return 2016;
  }

  return Number(label);
}

export function buildTravelSummaries(
  trips: TravelDestination[]
): Record<string, TravelSummary> {
  return trips.reduce<Record<string, TravelSummary>>((acc, trip) => {
    if (!trip.countryCode) return acc;

    const countryName = getCountryName(trip.countryCode, trip.title);
    const visitLabel =
      trip.visitLabel ?? formatTravelVisitLabel(trip.date);
    const cities = extractVisitedCities(trip.content, trip.title, countryName);
    const existing = acc[trip.countryCode];
    const summaryNotes = trip.summaryNotes;
    const summaryTrip = {
      slug: trip.slug,
      title: trip.title,
      visitLabel,
      cities,
    };

    if (!existing) {
      acc[trip.countryCode] = {
        countryCode: trip.countryCode,
        countryName,
        flag: trip.flag,
        summaryNotes,
        trips: summaryNotes ? [] : [summaryTrip],
      };
      return acc;
    }

    if (existing.summaryNotes) {
      return acc;
    }

    acc[trip.countryCode] = {
      ...existing,
      trips: [...existing.trips, summaryTrip].sort(
        (a, b) =>
          getTravelSortValue(
            trips.find((candidate) => candidate.slug === b.slug)?.date ?? ""
          ) -
          getTravelSortValue(
            trips.find((candidate) => candidate.slug === a.slug)?.date ?? ""
          )
      ),
    };

    return acc;
  }, {});
}

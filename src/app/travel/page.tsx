import fs from "fs";
import path from "path";
import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { TravelPageContent } from "@/components/travel-page-content";
import { getAllContent } from "@/lib/mdx";
import {
  buildTravelSummaries,
  getTravelSortValue,
  getTravelTabLabel,
  getTravelTabSortValue,
} from "@/lib/travel";
import type { TravelDestination, TravelData } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel",
  description: "Places I have been and trips I have taken around the world.",
};

function loadTravelData(): TravelData {
  const filePath = path.join(process.cwd(), "data", "travels.json");
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

export default function TravelPage() {
  const { visitedCountries, arcs } = loadTravelData();
  const allTrips = getAllContent<TravelDestination>("travel").sort(
    (a, b) => getTravelSortValue(b.date) - getTravelSortValue(a.date)
  );
  const listedTrips = allTrips.filter(
    (trip) => trip.countryCode !== "AE" && !trip.hideFromGrid
  );
  const travelSummaries = buildTravelSummaries(allTrips);

  const tripsByYear = listedTrips.reduce<Record<string, TravelDestination[]>>(
    (acc, trip) => {
      const tabLabel = getTravelTabLabel(trip);
      if (!acc[tabLabel]) acc[tabLabel] = [];
      acc[tabLabel].push(trip);
      return acc;
    },
    {}
  );

  const sortedYears = Object.keys(tripsByYear).sort(
    (a, b) => getTravelTabSortValue(b) - getTravelTabSortValue(a)
  );

  return (
    <main className="max-w-6xl mx-auto px-6 pt-24 pb-16">
      <PageTransition>
        <SectionHeading
          title="Travel"
          subtitle="Places I have been and trips I have taken around the world."
        />
        <TravelPageContent
          visitedCountries={visitedCountries}
          arcs={arcs}
          tripsByYear={tripsByYear}
          sortedYears={sortedYears}
          travelSummaries={travelSummaries}
        />
      </PageTransition>
    </main>
  );
}

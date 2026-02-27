import fs from "fs";
import path from "path";
import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TravelGlobeLoader } from "@/components/travel-globe-loader";
import { TravelMap } from "@/components/travel-map";
import { TripCard } from "@/components/trip-card";
import { getAllContent } from "@/lib/mdx";
import type { TravelDestination, TravelPin, TravelArc } from "@/lib/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel",
  description: "Places I have been and trips I have taken around the world.",
};

function loadTravelData(): { pins: TravelPin[]; arcs: TravelArc[] } {
  const filePath = path.join(process.cwd(), "data", "travels.json");
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

export default function TravelPage() {
  const { pins, arcs } = loadTravelData();
  const trips = getAllContent<TravelDestination>("travel")
    .filter((t) => !t.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Also include draft trips (show all for now since all are draft)
  const allTrips = getAllContent<TravelDestination>("travel").sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Group trips by year
  const tripsByYear = allTrips.reduce<Record<string, TravelDestination[]>>(
    (acc, trip) => {
      const year = new Date(trip.date).getFullYear().toString();
      if (!acc[year]) acc[year] = [];
      acc[year].push(trip);
      return acc;
    },
    {}
  );

  const sortedYears = Object.keys(tripsByYear).sort(
    (a, b) => Number(b) - Number(a)
  );

  return (
    <main className="max-w-6xl mx-auto px-6 py-16">
      <PageTransition>
        <SectionHeading
          title="Travel"
          subtitle="Places I have been and trips I have taken around the world."
        />

        {/* 3D Globe */}
        <ScrollReveal>
          <div className="mb-12">
            <TravelGlobeLoader pins={pins} arcs={arcs} />
          </div>
        </ScrollReveal>

        {/* 2D Mapbox Map */}
        <ScrollReveal>
          <div className="mb-12">
            <TravelMap pins={pins} />
          </div>
        </ScrollReveal>

        {/* Trip cards grouped by year */}
        {sortedYears.map((year) => (
          <ScrollReveal key={year}>
            <div className="mb-10">
              <h3 className="text-2xl font-semibold mb-4">{year}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tripsByYear[year].map((trip) => (
                  <TripCard key={trip.slug} trip={trip} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </PageTransition>
    </main>
  );
}

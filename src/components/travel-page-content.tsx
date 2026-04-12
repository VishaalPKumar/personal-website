"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TravelGlobeLoader } from "@/components/travel-globe-loader";
import { TripCard } from "@/components/trip-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import type { TravelDestination, TravelArc } from "@/lib/types";

interface TravelPageContentProps {
  visitedCountries: string[];
  countryToSlug: Record<string, string>;
  arcs: TravelArc[];
  tripsByYear: Record<string, TravelDestination[]>;
  sortedYears: string[];
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
  exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: [0.4, 0, 1, 1] as const } },
};

export function TravelPageContent({
  visitedCountries,
  countryToSlug,
  arcs,
  tripsByYear,
  sortedYears,
}: TravelPageContentProps) {
  const [activeYear, setActiveYear] = useState(sortedYears[0] || "");
  const [focusCountry, setFocusCountry] = useState<string | null>(null);

  const currentTrips = tripsByYear[activeYear] || [];

  return (
    <>
      {/* 3D Globe */}
      <ScrollReveal>
        <div className="mb-12">
          <TravelGlobeLoader
            visitedCountries={visitedCountries}
            countryToSlug={countryToSlug}
            arcs={arcs}
            focusCountry={focusCountry}
          />
        </div>
      </ScrollReveal>

      {/* Year tabs */}
      <div className="mb-8">
        <div className="relative flex gap-1 border-b border-border">
          {sortedYears.map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`relative px-5 py-3 text-sm font-medium transition-colors ${
                activeYear === year
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {year}
              {activeYear === year && (
                <motion.div
                  layoutId="year-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Trip cards — animated on year change */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeYear}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {currentTrips.map((trip, i) => (
            <motion.div
              key={trip.slug}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onMouseEnter={() => setFocusCountry(trip.countryCode || null)}
              onMouseLeave={() => setFocusCountry(null)}
            >
              <TripCard trip={trip} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

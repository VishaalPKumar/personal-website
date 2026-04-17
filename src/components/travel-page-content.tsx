"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TravelGlobeLoader } from "@/components/travel-globe-loader";
import { TripCard } from "@/components/trip-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { formatTravelVisitLabel } from "@/lib/travel";
import type { TravelDestination, TravelArc, TravelSummary } from "@/lib/types";

interface TravelPageContentProps {
  visitedCountries: string[];
  arcs: TravelArc[];
  tripsByYear: Record<string, TravelDestination[]>;
  sortedYears: string[];
  travelSummaries: Record<string, TravelSummary>;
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
  arcs,
  tripsByYear,
  sortedYears,
  travelSummaries,
}: TravelPageContentProps) {
  const [activeYear, setActiveYear] = useState(sortedYears[0] || "");
  const [focusCountry, setFocusCountry] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedTrip, setSelectedTrip] = useState<TravelDestination | null>(null);

  const currentTrips = tripsByYear[activeYear] || [];
  const selectedSummary = selectedCountry
    ? travelSummaries[selectedCountry] ?? null
    : null;
  const selectedTripDetails = selectedTrip?.countryCode
    ? travelSummaries[selectedTrip.countryCode]?.trips.find(
        (trip) => trip.slug === selectedTrip.slug
      ) ?? null
    : null;

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedCountry(null);
        setSelectedTrip(null);
      }
    }

    if (selectedCountry || selectedTrip) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedCountry, selectedTrip]);

  return (
    <>
      {/* 3D Globe */}
      <ScrollReveal>
        <div className="mb-12">
          <TravelGlobeLoader
            visitedCountries={visitedCountries}
            arcs={arcs}
            focusCountry={focusCountry}
            onCountrySelect={setSelectedCountry}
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
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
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
              <TripCard
                trip={trip}
                onClick={() => {
                  setSelectedCountry(null);
                  setSelectedTrip(trip);
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {selectedSummary && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCountry(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-border bg-background p-6 shadow-2xl"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative h-8 w-12 overflow-hidden rounded-md border border-border/60">
                    <Image
                      src={selectedSummary.flag}
                      alt={`${selectedSummary.countryName} flag`}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                      {selectedSummary.countryName}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Travel summary
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCountry(null)}
                  className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Close
                </button>
              </div>

              {selectedSummary.summaryNotes ? (
                <div className="rounded-2xl border border-border bg-card/60 p-5">
                  <div className="space-y-2">
                    {selectedSummary.summaryNotes.map((note) => (
                      <p key={note} className="text-base font-medium text-foreground">
                        {note}
                      </p>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {selectedSummary.trips.map((trip) => (
                    <section
                      key={trip.slug}
                      className="rounded-2xl border border-border bg-card/60 p-4"
                    >
                      <div className="mb-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-lg font-semibold text-foreground">
                            {trip.title}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {trip.visitLabel}
                          </p>
                        </div>
                      </div>

                      {trip.cities.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {trip.cities.map((city) => (
                            <span
                              key={`${trip.slug}-${city}`}
                              className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-foreground"
                            >
                              {city}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          City details have not been added yet.
                        </p>
                      )}
                    </section>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedTrip && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTrip(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-border bg-background p-6 shadow-2xl"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative h-8 w-12 overflow-hidden rounded-md border border-border/60">
                    <Image
                      src={selectedTrip.flag}
                      alt={`${selectedTrip.title} flag`}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                      {selectedTrip.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {selectedTrip.visitLabel ?? formatTravelVisitLabel(selectedTrip.date)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTrip(null)}
                  className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Close
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedTripDetails && selectedTripDetails.cities.length > 0 ? (
                  selectedTripDetails.cities.map((city) => (
                      <span
                        key={`${selectedTrip.slug}-${city}`}
                        className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground"
                      >
                        {city}
                      </span>
                    ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    City details have not been added yet.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

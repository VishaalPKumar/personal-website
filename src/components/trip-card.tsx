"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { formatTravelVisitLabel } from "@/lib/travel";
import type { TravelDestination } from "@/lib/types";

interface TripCardProps {
  trip: TravelDestination;
  onClick?: () => void;
}

export function TripCard({ trip, onClick }: TripCardProps) {
  const visitLabel = trip.visitLabel ?? formatTravelVisitLabel(trip.date);

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative h-40 overflow-hidden rounded-xl"
    >
      <button
        type="button"
        onClick={onClick}
        className="block h-full w-full text-left"
        aria-label={`Open travel summary for ${trip.title}`}
      >
        {trip.image ? (
          <Image
            src={trip.image}
            alt={trip.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-accent/10" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-3">
          <div className="flex items-end gap-2">
            <div className="relative h-4 w-6 flex-shrink-0 overflow-hidden rounded-sm border border-white/20">
              <Image
                src={trip.flag}
                alt={`${trip.title} flag`}
                fill
                className="object-cover"
                sizes="24px"
              />
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight text-white">
                {trip.title}
              </p>
              <p className="mt-0.5 text-xs text-white/60">
                {visitLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-start justify-end p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            View summary
          </span>
        </div>
      </button>
    </motion.div>
  );
}

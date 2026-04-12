"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { TravelDestination } from "@/lib/types";

interface TripCardProps {
  trip: TravelDestination;
}

export function TripCard({ trip }: TripCardProps) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="rounded-xl border border-border bg-background shadow-sm hover:shadow-md hover:border-accent/30 transition-shadow duration-200"
    >
      <Link
        href={`/travel/${trip.slug}`}
        className="flex items-center gap-4 p-4"
      >
        <div className="relative w-10 h-7 flex-shrink-0 rounded overflow-hidden border border-border">
          <Image
            src={trip.flag}
            alt={`${trip.title} flag`}
            fill
            className="object-cover"
            sizes="40px"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold truncate">{trip.title}</p>
          <p className="text-sm text-muted-foreground">
            {new Date(trip.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
            })}
          </p>
        </div>
        <span className="text-muted-foreground">&rarr;</span>
      </Link>
    </motion.div>
  );
}

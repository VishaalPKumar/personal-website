"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { TravelArc } from "@/lib/types";

const TravelGlobe = dynamic(
  () =>
    import("@/components/travel-globe").then((mod) => ({
      default: mod.TravelGlobe,
    })),
  { ssr: false }
);

interface TravelGlobeLoaderProps {
  visitedCountries: string[];
  arcs: TravelArc[];
  focusCountry?: string | null;
  onCountrySelect?: (countryCode: string) => void;
}

export function TravelGlobeLoader(props: TravelGlobeLoaderProps) {
  const [isReady, setIsReady] = useState(false);

  return (
    <div className="relative w-full" style={{ minHeight: 400 }}>
      {/* Skeleton pulse shown until globe fades in */}
      <AnimatePresence>
        {!isReady && (
          <motion.div
            key="skeleton"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-[min(90vw,600px)] aspect-square rounded-full bg-muted animate-pulse opacity-40" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Globe fades in once ready */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isReady ? 1 : 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        onAnimationComplete={() => {}}
      >
        <TravelGlobe
          {...props}
          onReady={() => setIsReady(true)}
        />
      </motion.div>
    </div>
  );
}

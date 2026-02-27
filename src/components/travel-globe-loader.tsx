"use client";

import dynamic from "next/dynamic";
import type { TravelPin, TravelArc } from "@/lib/types";

const TravelGlobe = dynamic(
  () =>
    import("@/components/travel-globe").then((mod) => ({
      default: mod.TravelGlobe,
    })),
  { ssr: false }
);

interface TravelGlobeLoaderProps {
  pins: TravelPin[];
  arcs: TravelArc[];
}

export function TravelGlobeLoader({ pins, arcs }: TravelGlobeLoaderProps) {
  return <TravelGlobe pins={pins} arcs={arcs} />;
}

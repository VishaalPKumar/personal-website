"use client";

import { useEffect, useRef, useState } from "react";
import Globe from "react-globe.gl";
import type { TravelPin, TravelArc } from "@/lib/types";

interface TravelGlobeProps {
  pins: TravelPin[];
  arcs: TravelArc[];
}

export function TravelGlobe({ pins, arcs }: TravelGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 500 });

  useEffect(() => {
    function updateSize() {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setDimensions({ width, height: Math.min(500, width) });
      }
    }
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full flex items-center justify-center overflow-hidden rounded-xl"
    >
      {dimensions.width > 0 && (
        <Globe
          width={dimensions.width}
          height={dimensions.height}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
          backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
          pointsData={pins}
          pointLat="lat"
          pointLng="lng"
          pointColor={() => "#2A9D8F"}
          pointAltitude={0.06}
          pointRadius={0.5}
          pointLabel={(d: object) => (d as TravelPin).city}
          arcsData={arcs}
          arcColor={() => "#2A9D8F"}
          arcDashLength={0.4}
          arcDashGap={0.2}
          arcDashAnimateTime={1500}
          enablePointerInteraction={true}
        />
      )}
    </div>
  );
}

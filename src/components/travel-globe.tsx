"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Globe from "react-globe.gl";
import type { TravelPin, TravelArc } from "@/lib/types";

interface TravelGlobeProps {
  pins: TravelPin[];
  arcs: TravelArc[];
}

export function TravelGlobe({ pins, arcs }: TravelGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const globeRef = useRef<any>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 700 });

  useEffect(() => {
    function updateSize() {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setDimensions({ width, height: Math.min(700, width * 0.9) });
      }
    }
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Focus on latest destination (Germany) and set up rotation
  useEffect(() => {
    if (globeRef.current) {
      globeRef.current.pointOfView({ lat: 51, lng: 10, altitude: 2 }, 1000);

      const controls = globeRef.current.controls();
      if (controls) {
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.4;
        controls.enableDamping = true;
        controls.dampingFactor = 0.1;
      }
    }
  }, [dimensions.width]);

  const handleMouseDown = useCallback(() => {
    if (globeRef.current) {
      const controls = globeRef.current.controls();
      if (controls) controls.autoRotate = false;
    }
  }, []);

  const handleMouseUp = useCallback(() => {
    setTimeout(() => {
      if (globeRef.current) {
        const controls = globeRef.current.controls();
        if (controls) controls.autoRotate = true;
      }
    }, 2000);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full flex items-center justify-center overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
    >
      {dimensions.width > 0 && (
        <Globe
          ref={globeRef}
          width={dimensions.width}
          height={dimensions.height}
          backgroundColor="rgba(0,0,0,0)"
          showGlobe={true}
          showAtmosphere={true}
          atmosphereColor="#2A9D8F"
          atmosphereAltitude={0.15}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          showGraticules={true}
          pointsData={pins}
          pointLat="lat"
          pointLng="lng"
          pointColor={() => "#E76F51"}
          pointAltitude={0.04}
          pointRadius={0.6}
          pointLabel={(d: object) => {
            const pin = d as TravelPin;
            return `<div style="background: rgba(0,0,0,0.8); color: white; padding: 6px 12px; border-radius: 8px; font-size: 13px; font-weight: 500;">${pin.city}, ${pin.country}</div>`;
          }}
          arcsData={arcs}
          arcColor={() => ["#2A9D8F", "#E9C46A"]}
          arcDashLength={0.5}
          arcDashGap={0.3}
          arcDashAnimateTime={2000}
          arcStroke={0.8}
          enablePointerInteraction={true}
        />
      )}
    </div>
  );
}

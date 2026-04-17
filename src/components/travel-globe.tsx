"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Globe from "react-globe.gl";
import { useTheme } from "next-themes";
import { MeshPhongMaterial, Color } from "three";
import type { TravelArc } from "@/lib/types";

const GEOJSON_URL =
  "https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson";

interface GeoFeature {
  type: "Feature";
  properties: Record<string, string>;
  geometry: {
    type: string;
    coordinates: number[][][] | number[][][][];
  };
}

interface TravelGlobeProps {
  visitedCountries: string[];
  arcs: TravelArc[];
  focusCountry?: string | null;
  onReady?: () => void;
  onCountrySelect?: (countryCode: string) => void;
}

function computeCentroid(feature: GeoFeature): { lat: number; lng: number } {
  const coords: number[][] = [];
  const geom = feature.geometry;
  if (geom.type === "Polygon") {
    (geom.coordinates as number[][][])[0].forEach((c) => coords.push(c));
  } else if (geom.type === "MultiPolygon") {
    (geom.coordinates as number[][][][]).forEach((poly) =>
      poly[0].forEach((c) => coords.push(c))
    );
  }
  if (coords.length === 0) return { lat: 0, lng: 0 };
  const avgLng = coords.reduce((s, c) => s + c[0], 0) / coords.length;
  const avgLat = coords.reduce((s, c) => s + c[1], 0) / coords.length;
  return { lat: avgLat, lng: avgLng };
}

function getIsoCode(feat: GeoFeature): string {
  return feat.properties.ISO_A2 || feat.properties.ISO_A2_EH || "";
}

export function TravelGlobe({
  visitedCountries,
  arcs,
  focusCountry,
  onReady,
  onCountrySelect,
}: TravelGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const globeRef = useRef<any>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 700 });
  const [countries, setCountries] = useState<GeoFeature[]>([]);
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  const visitedSet = useMemo(
    () => new Set(visitedCountries),
    [visitedCountries]
  );

  // Fetch GeoJSON country data
  useEffect(() => {
    fetch(GEOJSON_URL)
      .then((res) => res.json())
      .then((data) => {
        setCountries(data.features as GeoFeature[]);
      })
      .catch((err) => console.error("Failed to load GeoJSON:", err));
  }, []);

  // Responsive sizing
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

  // Signal ready state when globe is rendered
  useEffect(() => {
    if (dimensions.width > 0 && mounted && resolvedTheme) {
      onReady?.();
    }
  }, [dimensions.width, mounted, resolvedTheme, onReady]);

  // Focus on Germany and set up rotation (runs once when globe is ready)
  useEffect(() => {
    if (!globeRef.current || !dimensions.width) return;

    globeRef.current.pointOfView({ lat: 51, lng: 10, altitude: 2 }, 1000);

    const controls = globeRef.current.controls();
    if (controls) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.4;
      controls.enableDamping = true;
      controls.dampingFactor = 0.1;
      controls.enableZoom = false;
    }
  }, [dimensions.width]);

  // Pre-configured globe material — renders with correct color immediately
  const globeMaterial = useMemo(() => {
    const mat = new MeshPhongMaterial();
    mat.color = new Color(isDark ? "#1a1a2e" : "#f0ece6");
    mat.transparent = true;
    mat.opacity = 0.8;
    return mat;
  }, [isDark]);

  // Handle focusCountry changes
  useEffect(() => {
    if (!focusCountry || !globeRef.current || countries.length === 0) return;

    const feature = countries.find((f) => getIsoCode(f) === focusCountry);
    if (!feature) return;

    const { lat, lng } = computeCentroid(feature);
    globeRef.current.pointOfView({ lat, lng, altitude: 2.0 }, 1000);
  }, [focusCountry, countries]);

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

  const handleMouseEnter = useCallback(() => {
    if (globeRef.current) {
      const controls = globeRef.current.controls();
      if (controls) controls.enableZoom = true;
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (globeRef.current) {
      const controls = globeRef.current.controls();
      if (controls) controls.enableZoom = false;
    }
  }, []);

  const isVisited = useCallback(
    (feat: GeoFeature): boolean => {
      const iso = getIsoCode(feat);
      return visitedSet.has(iso);
    },
    [visitedSet]
  );

  // Click handler for visited countries: zoom then open the summary popup
  const handlePolygonClick = useCallback(
    (d: object) => {
      const feat = d as GeoFeature;
      if (!isVisited(feat)) return;

      const iso = getIsoCode(feat);
      if (!iso || !globeRef.current) return;

      // Pause auto-rotate during zoom
      const controls = globeRef.current.controls();
      if (controls) controls.autoRotate = false;

      // Zoom into the country
      const { lat, lng } = computeCentroid(feat);
      globeRef.current.pointOfView({ lat, lng, altitude: 1.2 }, 1000);

      // Open the popup after the zoom animation completes
      setTimeout(() => {
        onCountrySelect?.(iso);
      }, 1000);
    },
    [isVisited, onCountrySelect]
  );

  // Polygon colors
  const polygonCapColor = useCallback(
    (d: object) => {
      const feat = d as GeoFeature;
      if (isVisited(feat)) {
        return "rgba(42, 157, 143, 0.5)";
      }
      return isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.04)";
    },
    [isVisited, isDark]
  );

  const polygonSideColor = useCallback(
    (d: object) => {
      const feat = d as GeoFeature;
      if (isVisited(feat)) {
        return "rgba(42, 157, 143, 0.2)";
      }
      return "rgba(0, 0, 0, 0)";
    },
    [isVisited]
  );

  const polygonStrokeColor = useCallback(
    (d: object) => {
      const feat = d as GeoFeature;
      if (isVisited(feat)) {
        return "rgba(0, 0, 0, 0)";
      }
      return isDark ? "rgba(255, 255, 255, 0.25)" : "rgba(0, 0, 0, 0.15)";
    },
    [isVisited, isDark]
  );

  const polygonAltitude = useCallback(
    (d: object) => {
      const feat = d as GeoFeature;
      return isVisited(feat) ? 0.012 : 0.002;
    },
    [isVisited]
  );

  const polygonLabel = useCallback(
    (d: object) => {
      const feat = d as GeoFeature;
      if (isVisited(feat)) {
        const name = feat.properties.NAME || feat.properties.ADMIN || "";
        return `<div style="background: rgba(0,0,0,0.8); color: #2A9D8F; padding: 6px 12px; border-radius: 8px; font-size: 13px; font-weight: 600;">${name}</div>`;
      }
      return "";
    },
    [isVisited]
  );

  return (
    <div
      ref={containerRef}
      className="w-full flex items-center justify-center overflow-hidden"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => {
        handleMouseUp();
        handleMouseLeave();
      }}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
    >
      {dimensions.width > 0 && mounted && resolvedTheme && (
        <Globe
          ref={globeRef}
          width={dimensions.width}
          height={dimensions.height}
          backgroundColor="rgba(0,0,0,0)"
          showGlobe={true}
          globeImageUrl={undefined}
          globeMaterial={globeMaterial}
          showAtmosphere={true}
          atmosphereColor="#2A9D8F"
          atmosphereAltitude={0.15}
          showGraticules={false}
          polygonsData={countries}
          polygonCapColor={polygonCapColor}
          polygonSideColor={polygonSideColor}
          polygonStrokeColor={polygonStrokeColor}
          polygonAltitude={polygonAltitude}
          polygonLabel={polygonLabel}
          onPolygonClick={handlePolygonClick}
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

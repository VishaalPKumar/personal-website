"use client";

import { useState } from "react";
import Map, { Marker, Popup } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";
import type { TravelPin } from "@/lib/types";

interface TravelMapProps {
  pins: TravelPin[];
}

export function TravelMap({ pins }: TravelMapProps) {
  const [selectedPin, setSelectedPin] = useState<TravelPin | null>(null);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  if (!token || token === "pk.placeholder") {
    return (
      <div className="w-full h-[400px] rounded-xl border border-border bg-muted flex items-center justify-center">
        <p className="text-muted-foreground">
          Map unavailable &mdash; Mapbox token not configured.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden border border-border">
      <Map
        mapboxAccessToken={token}
        initialViewState={{
          latitude: 48,
          longitude: 10,
          zoom: 3,
        }}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/light-v11"
      >
        {pins.map((pin, i) => (
          <Marker
            key={`${pin.city}-${i}`}
            latitude={pin.lat}
            longitude={pin.lng}
            anchor="center"
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              setSelectedPin(pin);
            }}
          >
            <div className="w-3 h-3 rounded-full bg-[#2A9D8F] border-2 border-white shadow cursor-pointer" />
          </Marker>
        ))}

        {selectedPin && (
          <Popup
            latitude={selectedPin.lat}
            longitude={selectedPin.lng}
            anchor="bottom"
            onClose={() => setSelectedPin(null)}
            closeOnClick={false}
          >
            <div className="text-sm text-gray-900">
              <p className="font-semibold">{selectedPin.city}</p>
              <p>{selectedPin.country}</p>
              <p className="text-gray-500">{selectedPin.date}</p>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  );
}

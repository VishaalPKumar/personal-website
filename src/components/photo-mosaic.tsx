"use client";

import Image from "next/image";
import type { MemoryPhoto } from "@/lib/types";

interface PhotoMosaicProps {
  photos: MemoryPhoto[];
}

export function PhotoMosaic({ photos }: PhotoMosaicProps) {
  if (!photos || photos.length === 0) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {photos.map((photo, i) => (
        <div
          key={i}
          className={`relative overflow-hidden rounded-lg group ${
            photo.span === "wide" ? "col-span-2" : ""
          } ${photo.span === "tall" ? "row-span-2" : ""}`}
        >
          <div className={`relative ${photo.span === "tall" ? "h-full min-h-64" : "aspect-[4/3]"}`}>
            <Image
              src={photo.src}
              alt={photo.caption || `Photo ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {photo.caption && (
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end">
                <p className="text-white text-sm p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  {photo.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

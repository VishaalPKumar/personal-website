"use client";

import { useEffect, useState } from "react";
import type { MemoryPhoto } from "@/lib/types";

interface PhotoMosaicProps {
  photos: MemoryPhoto[];
}

export function PhotoMosaic({ photos }: PhotoMosaicProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? current : (current + 1) % photos.length
        );
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null ? current : (current - 1 + photos.length) % photos.length
        );
      }
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [photos.length, selectedIndex]);

  if (!photos || photos.length === 0) return null;

  return (
    <>
      <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
        {photos.map((photo, index) => (
          <figure
            key={photo.src}
            className="mb-3 break-inside-avoid overflow-hidden rounded-xl border border-border bg-muted/20"
          >
            {photo.type === "video" ? (
              <video
                src={photo.src}
                poster={photo.poster}
                controls
                playsInline
                preload="metadata"
                className="block h-auto w-full bg-black"
              />
            ) : (
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="block w-full cursor-zoom-in"
                aria-label={`Expand ${photo.caption || `image ${index + 1}`}`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption || `Photo ${index + 1}`}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              </button>
            )}

            {photo.caption && (
              <figcaption className="px-3 py-2 text-sm text-muted-foreground">
                {photo.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {selectedPhoto && selectedPhoto.type !== "video" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 md:p-8"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Expanded memory image"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-sm text-white transition-colors hover:bg-black/60"
            aria-label="Close expanded image"
          >
            Close
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedIndex((current) =>
                    current === null ? current : (current - 1 + photos.length) % photos.length
                  );
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 px-3 py-2 text-white transition-colors hover:bg-black/60"
                aria-label="Previous image"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedIndex((current) =>
                    current === null ? current : (current + 1) % photos.length
                  );
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 px-3 py-2 text-white transition-colors hover:bg-black/60"
                aria-label="Next image"
              >
                &rarr;
              </button>
            </>
          )}

          <div
            className="max-h-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.caption || "Expanded memory image"}
              className="max-h-[85vh] w-auto max-w-full rounded-xl"
            />
            {selectedPhoto.caption && (
              <p className="mt-3 text-center text-sm text-white/80">
                {selectedPhoto.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

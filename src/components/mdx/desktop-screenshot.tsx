import Image from "next/image";

interface DesktopScreenshotProps {
  src: string;
  alt?: string;
}

export function DesktopScreenshot({ src, alt = "" }: DesktopScreenshotProps) {
  return (
    <figure className="my-8">
      <div className="rounded-xl border border-border overflow-hidden shadow-lg bg-muted/30">
        {/* Browser chrome bar */}
        <div className="flex items-center gap-2 px-4 py-2.5 bg-muted/60 border-b border-border">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
            <div className="w-3 h-3 rounded-full bg-green-400/60" />
          </div>
          <div className="flex-1 ml-2">
            <div className="w-48 h-5 bg-background/50 rounded-md" />
          </div>
        </div>
        {/* Screenshot */}
        <div className="relative w-full aspect-video">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 700px"
          />
        </div>
      </div>
      {alt && (
        <figcaption className="mt-3 text-sm text-muted-foreground text-center">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

import Image from "next/image";

interface PhoneMockupProps {
  src: string;
  alt?: string;
}

export function PhoneMockup({ src, alt = "" }: PhoneMockupProps) {
  const isGif = src.endsWith(".gif");

  return (
    <figure className="flex flex-col items-center my-8">
      <div className="relative w-[260px] rounded-[2.5rem] border-[6px] border-foreground/20 bg-black shadow-2xl overflow-hidden">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[28px] bg-black rounded-b-2xl z-10" />
        {/* Screen */}
        <div className="relative w-full aspect-[9/19.5] overflow-hidden">
          {isGif ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={alt} className="w-full h-full object-cover" />
          ) : (
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover"
              sizes="260px"
            />
          )}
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

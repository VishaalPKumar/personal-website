import { PhoneMockup } from "./phone-mockup";

interface Screenshot {
  src: string;
  alt?: string;
}

interface AppScreenshotsProps {
  screenshots: Screenshot[];
}

export function AppScreenshots({ screenshots }: AppScreenshotsProps) {
  return (
    <div className="my-8 -mx-6 px-6 overflow-x-auto">
      <div className="flex gap-6 justify-center flex-wrap">
        {screenshots.map((s, i) => (
          <PhoneMockup key={i} src={s.src} alt={s.alt} />
        ))}
      </div>
    </div>
  );
}

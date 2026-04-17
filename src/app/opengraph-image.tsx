import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Vishaal Kumar — Software Engineer. Traveler. Builder.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a1a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            width: "60px",
            height: "4px",
            backgroundColor: "#2A9D8F",
            marginBottom: "32px",
            borderRadius: "2px",
          }}
        />
        <p
          style={{
            fontSize: "72px",
            fontWeight: 700,
            color: "#e0e0e0",
            margin: 0,
            lineHeight: 1.1,
            letterSpacing: "-1px",
          }}
        >
          Vishaal Kumar
        </p>
        <p
          style={{
            fontSize: "28px",
            color: "#9ca3af",
            margin: "20px 0 0",
          }}
        >
          Software Engineer. Traveler. Builder.
        </p>
      </div>
    ),
    size
  );
}

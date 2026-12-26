import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #fff 0%, #f5fbf8 48%, #f9edf4 100%)",
          color: "#1f1f1f",
          padding: "60px",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            marginBottom: 24,
            fontWeight: 600,
          }}
        >
          Wanky Technologies
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 72,
            lineHeight: 1.05,
            fontWeight: 700,
            maxWidth: 900,
            marginBottom: 24,
          }}
        >
          We build technology that moves businesses forward.
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 28,
            maxWidth: 850,
            color: "#444",
          }}
        >
          Software engineering, digital platforms, cloud infrastructure and identity solutions.
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
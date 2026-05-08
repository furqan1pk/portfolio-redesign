import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Furqan Arshad — ML Scientist & GenAI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0c0e1a",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          fontFamily: "sans-serif",
          color: "#E1E0CC",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: "0.18em",
            color: "rgba(225, 224, 204, 0.5)",
            textTransform: "uppercase",
          }}
        >
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 220,
              fontWeight: 500,
              letterSpacing: "-0.06em",
              lineHeight: 0.9,
              color: "#E1E0CC",
              display: "flex",
              alignItems: "flex-start",
            }}
          >
            Furqan
            <span style={{ fontSize: 60, marginLeft: 8, marginTop: 20 }}>*</span>
          </div>
          <div
            style={{
              marginTop: 30,
              fontSize: 32,
              color: "rgba(225, 224, 204, 0.7)",
              maxWidth: 800,
            }}
          >
            ML Scientist · GenAI cost optimization · Neural decoding
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

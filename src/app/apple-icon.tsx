import { ImageResponse } from "next/og";
import { TILES } from "@/lib/tiles";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", background: "#ffffff" }}>
        <svg width="132" height="72" viewBox="-3 -3 251 134" fill="#00804f" stroke="#00804f" strokeWidth="5" strokeLinejoin="round">
          {TILES.map((t, i) => (
            <path key={i} d={t.d} />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}

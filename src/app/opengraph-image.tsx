import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";
import { TILES } from "@/lib/tiles";
import { loadPoppins } from "@/lib/og-fonts";

export const alt = `${site.name} : ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [semibold, bold, photo] = await Promise.all([
    loadPoppins(600),
    loadPoppins(700),
    readFile(join(process.cwd(), "public/media/piscine-eau.jpg")),
  ]);
  const fonts = [semibold, bold].filter((f): f is NonNullable<typeof f> => f !== null);
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#ffffff", fontFamily: "Poppins" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700, padding: "64px 56px 56px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <svg width="120" height="66" viewBox="-3 -3 251 134" fill="#00804f" stroke="#00804f" strokeWidth="4" strokeLinejoin="round">
              {TILES.map((t, i) => (
                <path key={i} d={t.d} />
              ))}
            </svg>
            <div style={{ width: 2, height: 60, background: "#e0e6e2" }} />
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
              <span style={{ fontSize: 34, fontWeight: 700, color: "#aa8962", letterSpacing: 1 }}>ROCK</span>
              <span style={{ fontSize: 29, color: "#808080", marginTop: 4 }}>Atitude</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 76, fontWeight: 600, color: "#13201a", lineHeight: 1.02, letterSpacing: -3 }}>Chez vous, un site</div>
            <div style={{ fontSize: 76, fontWeight: 600, color: "#00804f", lineHeight: 1.02, letterSpacing: -3 }}>paradisiaque.</div>
            <div style={{ fontSize: 27, color: "#525a56", marginTop: 28, lineHeight: 1.35 }}>
              Piscines, cascades, rochers et aménagements paysagers au Cameroun
            </div>
          </div>
        </div>
        <div style={{ display: "flex", position: "relative", flex: 1, background: "#0b4a33" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={500} height={630} alt="" style={{ objectFit: "cover", width: "100%", height: "100%" }} />
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              display: "flex",
              background: "#00804f",
              color: "#ffffff",
              fontSize: 26,
              fontWeight: 600,
              padding: "18px 28px",
            }}
          >
            Yaoundé · Douala
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}

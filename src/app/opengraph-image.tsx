import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} – ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0d0d0e", color: "#f2f2f2", padding: 80 }}>
        <div style={{ display: "flex", fontSize: 28, color: "#a0a0a8" }}>{site.url.replace(/^https?:\/\//, "")}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 40, color: "#a0a0a8", marginTop: 12 }}>
            {site.title} · {site.tagline}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

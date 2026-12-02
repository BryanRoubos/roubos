import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#080c12", color: "#f1f0e9", fontFamily: "Georgia, serif" }}>
        <div style={{ display: "flex", fontSize: 28, color: "#a9b4c0" }}>Bryan Roubos</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, lineHeight: 1.12, letterSpacing: -4 }}>
          <span>AI engineering.</span>
          <span style={{ color: "#c5d8d2" }}>Backend systems.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a9b4c0" }}>HU Utrecht · Python · Go · Kubernetes</div>
      </div>
    ),
    size
  );
}

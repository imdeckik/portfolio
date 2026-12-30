import { ImageResponse } from "next/og";

/* The preview image shown when the site link is shared (LinkedIn, Slack, iMessage...).
   Generated at build time. Applies to every page unless a page has its own opengraph-image.
   Preview it at /opengraph-image while `npm run dev` is running. */

export const alt = "Declan Kikyanto — I design products, then I build them.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#f5f5f7",
        color: "#111827",
      }}
    >
      {/* Top: name + status */}
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}
      >
        <div style={{ fontWeight: 600 }}>Declan Kikyanto</div>
        <div style={{ color: "#9ca3af" }}>/</div>
        <div style={{ color: "#6b7280" }}>Product Designer, Melbourne</div>
      </div>

      {/* Middle: headline */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          fontSize: 84,
          fontWeight: 600,
          lineHeight: 1.1,
          letterSpacing: -2,
        }}
      >
        <span>I design products, then I&nbsp;</span>
        <span style={{ color: "#4a85d9" }}>build them.</span>
      </div>

      {/* Bottom: URL */}
      <div style={{ fontSize: 28, color: "#6b7280" }}>declankikyanto.com</div>
    </div>,
    size,
  );
}

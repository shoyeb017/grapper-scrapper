import { ImageResponse } from "next/og";
import { GrapperMark, GrapperWordmark } from "@/components/brand-symbol";
import { BRAND } from "@/lib/brand";

export const alt = "Grapper | Business discovery, connected.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: BRAND.colors.forest, color: "white", display: "flex", flexDirection: "column", padding: "72px 80px", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <GrapperMark variant="white" width={80} height={80} />
        <GrapperWordmark color="#ffffff" width={280} height={80} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.1, letterSpacing: -3 }}><span>Business discovery,</span><span>connected.</span></div>
        <div style={{ fontSize: 26, color: "#c8e7d2" }}>Discover businesses. Enrich contacts. Organize your leads.</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 18, letterSpacing: 3, color: BRAND.colors.mint }}><div style={{ width: 40, height: 3, background: BRAND.colors.mint }} />DISCOVER / ENRICH / EXPORT</div>
    </div>, size,
  );
}

import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/brand";
import { GrapperMark } from "@/components/brand-symbol";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: BRAND.colors.forest }}><GrapperMark variant="white" width={126} height={126} /></div>, size);
}

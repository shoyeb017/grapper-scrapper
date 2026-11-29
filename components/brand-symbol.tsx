import { BRAND } from "@/lib/brand";
import { LOGO_VIEWBOX, LOGO_TRANSFORM, LOGO_PATH, LOGO_ACCENT_PATH, WORDMARK_VIEWBOX, WORDMARK_TRANSFORM, WORDMARK_PATH } from "@/lib/logo";

export type LogoVariant = "color" | "flat" | "black" | "white";
export function GrapperMark({ className, variant = "color", width, height }: { className?: string; variant?: LogoVariant; width?: number; height?: number }) {
  const fill = variant === "white" ? "#ffffff" : variant === "black" ? "#000000" : BRAND.colors.green;
  return (
    <svg viewBox={LOGO_VIEWBOX} fill="none" aria-hidden="true" className={className} width={width} height={height}>
      <g transform={LOGO_TRANSFORM}>
        <path d={LOGO_PATH} fill={fill} />
        {variant === "color" && <path d={LOGO_ACCENT_PATH} fill={BRAND.colors.accent} />}
      </g>
    </svg>
  );
}
export function GrapperWordmark({ className, color, width, height }: { className?: string; color?: string; width?: number; height?: number }) {
  return <svg viewBox={WORDMARK_VIEWBOX} aria-hidden="true" className={className} width={width} height={height} fill={color ?? "currentColor"}><g transform={WORDMARK_TRANSFORM}><path d={WORDMARK_PATH} /></g></svg>;
}

"use client";
import { useEffect, useState } from "react";
import { Pause, Play, Monitor, Waves } from "lucide-react";
import { cn } from "@/lib/cn";
import { MOTION_EVENT, MOTION_KEY, currentMotionChoice, isMotionReduced, applyMotionChoice, syncMotion, type MotionChoice } from "@/lib/motion";
export function MotionSync() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const system = () => { if (currentMotionChoice() === "system") syncMotion(); };
    const storage = (event: StorageEvent) => { if (event.key === MOTION_KEY || event.key === null) syncMotion(); };
    syncMotion(); media.addEventListener("change", system); window.addEventListener("storage", storage);
    return () => { media.removeEventListener("change", system); window.removeEventListener("storage", storage); };
  }, []);
  return null;
}
function useMotionPreference() {
  const [choice, setChoice] = useState<MotionChoice>("system");
  const [reduced, setReduced] = useState(false);
  useEffect(() => { const update = () => { setChoice(currentMotionChoice()); setReduced(isMotionReduced()); }; update(); window.addEventListener(MOTION_EVENT, update); return () => window.removeEventListener(MOTION_EVENT, update); }, []);
  return { choice, reduced };
}
export function MotionToggle({ showLabel = false, className }: { showLabel?: boolean; className?: string }) {
  const { reduced } = useMotionPreference();
  const label = reduced ? "Enable motion" : "Pause motion";
  return <button type="button" aria-label={label} aria-pressed={!reduced} title={label} onClick={() => applyMotionChoice(reduced ? "full" : "reduced")} className={cn(showLabel ? "motion-toggle" : "ui-icon-button", className)}>
    {reduced ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}{showLabel && <span>{label}</span>}
  </button>;
}
export function MotionControls() {
  const { choice } = useMotionPreference();
  return <div><div role="group" aria-label="Motion preference" className="grid grid-cols-3 gap-2">{([
    ["system", "System", Monitor], ["full", "Animated", Waves], ["reduced", "Reduced", Pause],
  ] as const).map(([value,label,Icon]) => <button type="button" key={value} aria-pressed={choice === value} onClick={() => applyMotionChoice(value)} className={cn("motion-choice", choice === value && "motion-choice-active")}><Icon className="h-5 w-5" /><span>{label}</span></button>)}</div><p className="ui-hint mt-3">System follows your device preference. Choose Animated to enable floating and ambient movement, or Reduced to keep the interface still. Your choice is saved in this browser.</p></div>;
}

export type MotionChoice = "system" | "full" | "reduced";
export const MOTION_KEY = "grapper.motion";
export const MOTION_EVENT = "grapper:motion";
export function currentMotionChoice(): MotionChoice {
  try { const value = localStorage.getItem(MOTION_KEY); if (value === "full" || value === "reduced") return value; } catch {
    if (typeof document !== "undefined") {
      const value = document.documentElement.dataset.motion;
      if (value === "full" || value === "reduced") return value;
    }
  }
  return "system";
}
export function isMotionReduced(choice = currentMotionChoice()): boolean {
  return choice === "reduced" || (choice === "system" && typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
export function syncMotion() {
  const choice = currentMotionChoice();
  document.documentElement.dataset.motion = choice;
  document.documentElement.dataset.motionReduced = String(isMotionReduced(choice));
  window.dispatchEvent(new Event(MOTION_EVENT));
}
export function applyMotionChoice(choice: MotionChoice) {
  try { localStorage.setItem(MOTION_KEY, choice); } catch {}
  document.documentElement.dataset.motion = choice;
  document.documentElement.dataset.motionReduced = String(isMotionReduced(choice));
  window.dispatchEvent(new Event(MOTION_EVENT));
}

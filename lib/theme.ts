export const KEY = "grapper.theme";
export const EVENT = "grapper:theme";
export type ThemeChoice = "light" | "dark" | "system";
export function currentTheme(): "dark" | "light" { return typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light"; }
export function currentChoice(): ThemeChoice {
  try { const value = localStorage.getItem(KEY); if (value === "light" || value === "dark" || value === "system") return value; } catch {}
  return "system";
}
export function resolveTheme(choice: ThemeChoice): "dark" | "light" { return choice === "system" ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : choice; }
export function applyThemeChoice(choice: ThemeChoice) {
  document.documentElement.classList.toggle("dark", resolveTheme(choice) === "dark");
  try { localStorage.setItem(KEY, choice); } catch {}
  window.dispatchEvent(new Event(EVENT));
}
export function applyTheme(theme: "dark" | "light") { applyThemeChoice(theme); }

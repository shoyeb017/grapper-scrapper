"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { KEY, EVENT, currentTheme, currentChoice, resolveTheme, applyThemeChoice, type ThemeChoice } from "@/lib/theme";
export { currentTheme, currentChoice, resolveTheme, applyThemeChoice, applyTheme, type ThemeChoice } from "@/lib/theme";
export function ThemeSync() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => { document.documentElement.classList.toggle("dark", resolveTheme(currentChoice()) === "dark"); window.dispatchEvent(new Event(EVENT)); };
    const onSystem = () => { if (currentChoice() === "system") sync(); };
    const onStorage = (event: StorageEvent) => { if (event.key === KEY || event.key === null) sync(); };
    sync(); media.addEventListener("change", onSystem); window.addEventListener("storage", onStorage);
    return () => { media.removeEventListener("change", onSystem); window.removeEventListener("storage", onStorage); };
  }, []);
  return null;
}
export function useThemeChoice(): [ThemeChoice, (choice: ThemeChoice) => void] {
  const [choice, setChoice] = useState<ThemeChoice>("system");
  useEffect(() => { const update = () => setChoice(currentChoice()); update(); window.addEventListener(EVENT, update); return () => window.removeEventListener(EVENT, update); }, []);
  return [choice, applyThemeChoice];
}
export function ThemeToggle({ className, showLabel }: { className?: string; showLabel?: boolean }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => { const update = () => setTheme(currentTheme()); update(); window.addEventListener(EVENT, update); return () => window.removeEventListener(EVENT, update); }, []);
  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return <button type="button" className={cn("ui-icon-button", showLabel && "w-auto gap-2 px-3", className)} aria-label={label} title={label} aria-pressed={theme === "dark"} onClick={() => applyThemeChoice(theme === "dark" ? "light" : "dark")}>
    {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}{showLabel && <span>{theme === "dark" ? "Light" : "Dark"}</span>}
  </button>;
}

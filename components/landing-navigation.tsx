"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MOTION_EVENT, isMotionReduced } from "@/lib/motion";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme";
import { Modal } from "@/components/workspace-ui";

const links = [{ href: "#features", label: "Features" }, { href: "#how-it-works", label: "How it works" }, { href: "#workspace-modes", label: "Workspace modes" }];
export function LandingNavigation() {
  const [open, setOpen] = useState(false);
  return <header className="landing-header"><div className="landing-container flex min-w-0 items-center justify-between gap-3">
    <Brand />
    <nav aria-label="Site navigation" className="hidden items-center gap-7 lg:flex">{links.map(link => <a key={link.href} href={link.href} className="landing-nav-link">{link.label}</a>)}</nav>
    <div className="flex shrink-0 items-center gap-2"><ThemeToggle /><Link href="/dashboard" className="ui-button ui-button-primary" aria-label="Open Grapper workspace"><span className="hidden sm:inline">Open workspace</span><ArrowUpRight className="h-4 w-4" /></Link><button type="button" className="ui-icon-button lg:hidden" aria-label="Open site navigation" aria-expanded={open} onClick={() => setOpen(true)}><Menu className="h-[18px] w-[18px]" /></button></div>
    {open && <Modal label="Site navigation" onClose={() => setOpen(false)} className="nav-dialog"><div className="flex items-center justify-between border-b border-line p-5"><Brand /><button className="ui-icon-button" aria-label="Close site navigation" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button></div><nav aria-label="Mobile site navigation" className="slim-scroll flex min-h-0 flex-1 overflow-y-auto flex-col gap-2 p-5">{links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="nav-link">{link.label}</a>)}<Link href="/dashboard" onClick={() => setOpen(false)} className="ui-button ui-button-primary mt-4">Open workspace <ArrowUpRight className="h-4 w-4" /></Link></nav></Modal>}
  </div></header>;
}
export function LandingMotion() {
  useEffect(() => {
    const root = document.querySelector(".landing");
    if (!root) return;
    let observer: IntersectionObserver | undefined;
    const setup = () => {
      observer?.disconnect(); root.classList.remove("reveal-ready");
      if (isMotionReduced() || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer?.unobserve(entry.target); } }), { threshold: .08 });
      root.classList.add("reveal-ready"); root.querySelectorAll("[data-reveal]").forEach(element => observer?.observe(element));
    };
    setup(); window.addEventListener(MOTION_EVENT, setup);
    return () => { observer?.disconnect(); root.classList.remove("reveal-ready"); window.removeEventListener(MOTION_EVENT, setup); };
  }, []);
  return null;
}

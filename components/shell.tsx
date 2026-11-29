"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Bookmark, Building2, ChevronRight, Download, Home, Layers, LayoutDashboard, Map, MapPinned, Menu, Plus, Plug, ScrollText, Search, Settings, X } from "lucide-react";
import { Brand } from "@/components/brand";
import { GrapperMark } from "@/components/brand-symbol";
import { BRAND } from "@/lib/brand";
import { MotionSync, MotionToggle } from "@/components/motion";
import { ThemeToggle, ThemeSync } from "@/components/theme";
import { Modal, ResourceNotice } from "@/components/workspace-ui";
import { isDemoMode } from "@/lib/runtime-mode";

const groups = [
  { label: "Workspace", links: [{ href: "/dashboard", label: "Overview", icon: LayoutDashboard }, { href: "/businesses", label: "Businesses", icon: Building2 }, { href: "/jobs", label: "Lead packs", icon: Layers }, { href: "/map", label: "Map explorer", icon: Map }] },
  { label: "Discovery", links: [{ href: "/search", label: "New search", icon: Search }, { href: "/saved-searches", label: "Saved searches", icon: Bookmark }, { href: "/map-search", label: "Live map scraper", icon: MapPinned }] },
  { label: "Manage", links: [{ href: "/exports", label: "Export settings", icon: Download }, { href: "/providers", label: "Connections", icon: Plug }, { href: "/logs", label: "Activity log", icon: ScrollText }, { href: "/settings", label: "Settings", icon: Settings }] },
];
function isActive(href: string, pathname: string) { return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`); }
function Navigation({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return <nav aria-label="Main navigation" className="workspace-nav slim-scroll">{groups.map(group => <div key={group.label}><p className="nav-caption">{group.label}</p><div className="flex flex-col gap-1">{group.links.map(({ href, label, icon: Icon }) => <Link href={href} key={href} onClick={onNavigate} aria-current={isActive(href, pathname) ? "page" : undefined} className="nav-link"><Icon className="h-[18px] w-[18px]" aria-hidden="true" /><span>{label}</span>{href === "/map-search" && isDemoMode && <span className="ml-auto text-[10px] font-normal">Local</span>}</Link>)}</div></div>)}</nav>;
}
export function Shell({ children, notice }: { children: React.ReactNode; notice?: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = groups.flatMap(group => group.links.map(link => ({ ...link, group: group.label }))).find(link => isActive(link.href, pathname));
  const detail = current && pathname !== current.href;
  useEffect(() => { setOpen(false); }, [pathname]);
  if (pathname === "/") return <><ThemeSync /><MotionSync />{children}</>;
  return <div className="workspace-shell">
    <ThemeSync /><MotionSync />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <aside className="workspace-sidebar" aria-label="Workspace sidebar">
      <div className="workspace-brand"><Brand /></div>
      <Navigation pathname={pathname} />
      <div className="workspace-sidebar-footer"><p className="font-medium text-foreground">{isDemoMode ? "Demo workspace" : "Full workspace"}</p><p className="mt-1">{isDemoMode ? "Explore your business research." : "Your business research, organized."}</p><Link href="/settings" className="mt-3 inline-flex items-center gap-1.5 text-xs hover:text-foreground">Workspace settings <ArrowUpRight className="h-3 w-3" /></Link></div>
    </aside>
    {open && <Modal label="Workspace navigation" onClose={() => setOpen(false)} className="nav-dialog">
      <div className="flex items-center justify-between border-b border-line p-5"><Brand /><button className="ui-icon-button" onClick={() => setOpen(false)} aria-label="Close navigation"><X className="h-4 w-4" /></button></div>
      <div className="flex min-h-0 flex-1 flex-col p-4"><Navigation pathname={pathname} onNavigate={() => setOpen(false)} /></div>
      <div className="border-t border-line p-4 text-xs text-muted">{BRAND.tagline}</div>
    </Modal>}
    <div className="flex min-w-0 flex-1 flex-col">
      <header className="workspace-topbar">
        <div className="flex min-w-0 items-center gap-3">
          <button aria-label="Open navigation" aria-expanded={open} className="ui-icon-button lg:hidden" onClick={() => setOpen(true)}><Menu className="h-[18px] w-[18px]" /></button>
          <Link href="/" aria-label="Grapper home" className="inline-flex items-center gap-2 lg:hidden"><GrapperMark className="h-7 w-7 dark:hidden" /><GrapperMark variant="white" className="hidden h-7 w-7 dark:block" /><span className="text-base font-semibold tracking-tight">Grapper</span></Link>
          <nav aria-label="Breadcrumb" className="workspace-breadcrumbs hidden lg:flex"><Link href="/dashboard" aria-label="Workspace overview"><Home className="h-4 w-4" /></Link><ChevronRight className="h-3 w-3" /><span>{current?.group ?? "Workspace"}</span><ChevronRight className="h-3 w-3" />{detail ? <><Link href={current.href}>{current.label}</Link><ChevronRight className="h-3 w-3" /><span>Details</span></> : <span>{current?.label ?? "Overview"}</span>}</nav>
        </div>
        <div className="flex shrink-0 items-center gap-2"><span className="hidden rounded-md border border-line px-2 py-1 text-[11px] text-muted sm:inline-flex">{isDemoMode ? "Demo mode" : "Local mode"}</span><MotionToggle className="hidden md:inline-flex" /><ThemeToggle />{pathname !== "/search" && <Link href="/search" className="ui-button ui-button-primary" aria-label="New search"><Plus className="h-4 w-4" /><span className="hidden sm:inline">New search</span></Link>}</div>
      </header>
      <main id="main-content" tabIndex={-1} className="workspace-content"><div className="workspace-ambient" aria-hidden="true"><span /><span /></div><ResourceNotice key={pathname} />{notice}{children}</main>
      <footer className="workspace-footer"><span className="font-medium">{BRAND.name}</span><span className="mx-2" aria-hidden="true">/</span>{BRAND.tagline}<a href={BRAND.url} target="_blank" rel="noreferrer" className="ml-auto hidden items-center gap-1.5 sm:inline-flex">mygrapper.vercel.app<ArrowUpRight className="h-3.5 w-3.5" /></a></footer>
    </div>
  </div>;
}

"use client";
import { requestJson } from "@/lib/http-client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/workspace-ui";
import { isDemoMode } from "@/lib/runtime-mode";
import { BRAND } from "@/lib/brand";
import {
  ArrowRight,
  Building2,
  Globe,
  Layers,
  Mail,
  Package,
  Phone,
  Search,
} from "lucide-react";
import { Badge, Card, EmptyState, HealthDot, PackBadge, Section, SkeletonList, StatCard, statusTone } from "@/components/ui";

interface Pack {
  id: string;
  keyword: string;
  locationText: string;
  status: string;
  totalSaved: number;
  totalDiscovered: number;
  createdAt: string;
  providerAttempts?: { provider?: string; status?: string }[];
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, withWebsite: 0, withEmail: 0, withPhone: 0, packs: 0 });
  const [health, setHealth] = useState<Record<string, { status: string; message?: string }>>({});
  const [packs, setPacks] = useState<Pack[]>([]);

  useEffect(() => {
    Promise.all([
      requestJson("/api/businesses").catch(() => null),
      requestJson("/api/health").catch(() => null),
      requestJson("/api/jobs").catch(() => null),
    ]).then(([biz, h, jobs]) => {
      const list = biz?.businesses ?? [];
      setStats({
        total: list.length,
        withWebsite: list.filter((b: { website: string }) => b.website).length,
        withEmail: list.filter((b: { emails: string[] }) => b.emails?.length).length,
        withPhone: list.filter((b: { phones: string[] }) => b.phones?.length).length,
        packs: jobs?.total ?? 0,
      });
      setPacks(((jobs?.jobs ?? []) as Pack[]).slice(0, 7));
      if (h) setHealth(h);
      setLoading(false);
    });
  }, []);

  return (
    <div className="page-content">
      <PageHeader title="Workspace overview" eyebrow="Grapper workspace" description="Your business research at a glance. Pick up a recent pack or start a new search." />
      <div className="dashboard-intro animate-fade-up">
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-xl"><p className="text-lg font-semibold tracking-tight text-foreground">{BRAND.tagline}</p><p className="mt-2 text-sm text-muted">Discover businesses, enrich contact details, and organize your next opportunity in one workspace.</p></div>
          <Link href="/search" className="ui-button ui-button-primary"><Search className="h-4 w-4" />Discover businesses</Link>
        </div>
      </div>

      {/* Stats */}
      <div className="animate-fade-up-1 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        <StatCard icon={Building2} label="Businesses" value={stats.total} tone="indigo" />
        <StatCard icon={Globe} label="With website" value={stats.withWebsite} tone="sky" />
        <StatCard icon={Mail} label="With email" value={stats.withEmail} tone="emerald" />
        <StatCard icon={Phone} label="With phone" value={stats.withPhone} tone="amber" />
        <StatCard icon={Layers} label="Lead packs" value={stats.packs} tone="violet" />
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-5">
        {/* Recent scraped packs */}
        <Section
          title="Recent scraped packs"
          subtitle="Latest scrapings — open a pack for its own results"
          className="animate-fade-up-2 lg:col-span-3"
          action={
            <Link href="/jobs" className="inline-flex items-center gap-1 text-sm font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300">
              All packs <ArrowRight className="h-4 w-4" />
            </Link>
          }
        >
          {loading ? (
            <SkeletonList rows={5} />
          ) : packs.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No scraped packs yet"
              hint="Start your first scraping — try “Restaurants” in “Dhaka, Bangladesh” with Browser Discovery."
              action={
                <Link href="/search" className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700">
                  <Search className="h-4 w-4" /> Discover businesses
                </Link>
              }
            />
          ) : (
            <ul className="slim-scroll stagger flex max-h-96 flex-col gap-2 overflow-y-auto">
              {packs.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/jobs/${p.id}`}
                    className="flex items-center gap-3 rounded-md border border-transparent px-3 py-2.5 transition hover:border-slate-200 hover:bg-surface-subtle dark:hover:bg-slate-800/60"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent text-[var(--accent-text)]">
                      <Package className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-slate-900 dark:text-white">{p.keyword}</span>
                      <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                        {p.locationText} · {p.totalSaved} leads
                      </span>
                    </span>
                    <PackBadge job={p} />
                    <Badge tone={statusTone(p.status)}>{p.status}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <div className="flex flex-col gap-4 lg:col-span-2">
          {/* Health */}
          <Section title="Connection status" subtitle="Live integration status" className="animate-fade-up-2">
            {loading || Object.keys(health).length === 0 ? (
              <SkeletonList rows={4} />
            ) : (
              <ul className="flex flex-col gap-2">
                {Object.entries(health).map(([k, v]) => (
                  <li key={k} className="flex items-center gap-2.5 rounded-md bg-surface-subtle dark:bg-slate-800/50 px-3 py-2.5 text-sm">
                    <HealthDot status={v.status} />
                    <span className="font-medium capitalize">{k.replace(/_/g, " ")}</span>
                    <Badge tone={statusTone(v.status)} className="ml-auto">
                      {v.status.replace(/_/g, " ")}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/providers" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300">
              Setup guide <ArrowRight className="h-4 w-4" />
            </Link>
          </Section>

          {/* Global search shortcut */}
          <Section title="Global search" subtitle="All leads together" className="animate-fade-up-3"
            action={
              <Link href="/businesses" className="inline-flex items-center gap-1 text-sm font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300">
                Open search <ArrowRight className="h-4 w-4" />
              </Link>
            }
          >
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {stats.total} leads in one searchable pool — filter by name, city, provider or missing data.
              Prefer one scraping at a time? Open a scraped pack instead.
            </p>
            <Link href="/jobs" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300">
              Open scraped packs <ArrowRight className="h-4 w-4" />
            </Link>
          </Section>

          {/* Quick card */}
          {!isDemoMode && <Card className="animate-fade-up-3 bg-gradient-to-br from-slate-900 to-teal-950 text-white">
            <p className="text-sm font-semibold">No API key? No problem.</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Browser Discovery scrapes live map listings and OpenStreetMap — no Google key needed.
            </p>
            <Link href="/search" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-teal-300 hover:text-white">
              Try it now <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>}
        </div>
      </div>
    </div>
  );
}





"use client";
import { useEffect, useState, useId, cloneElement, isValidElement, type ButtonHTMLAttributes, type ReactNode } from "react";
import {
  AtSign,
  Check,
  Copy,
  Layers,
  MapPinned,
  MessageCircle,
  Music2,
  Pin,
  Send,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { isDemoMode, isDemoReadOnly, LOCAL_ONLY_MESSAGE } from "@/lib/runtime-mode";
import { cn } from "@/lib/cn";

/* ---------- Pack type ---------- */

export type PackKind = "map-session" | "normal";

// Session packs carry a browser_discovery attempt marked "session-list".
export function packKind(job: {
  providerAttempts?: { provider?: string; status?: string }[] | unknown;
}): PackKind {
  const attempts = (job?.providerAttempts ?? []) as { provider?: string; status?: string }[];
  return attempts.some((a) => a?.provider === "browser_discovery" && a?.status === "session-list")
    ? "map-session"
    : "normal";
}

export function PackBadge({ job, className }: { job: { providerAttempts?: { provider?: string; status?: string }[] | unknown }; className?: string }) {
  const kind = packKind(job);
  return <Badge tone="gray" className={className}>{kind === "map-session" ? <MapPinned className="h-3.5 w-3.5" /> : <Layers className="h-3.5 w-3.5" />}{kind === "map-session" ? "Live map" : "Search pack"}</Badge>;
}

/* ---------- Buttons ---------- */

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "success" | "dark";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "ui-button-primary", secondary: "ui-button-secondary", danger: "ui-button-danger",
  ghost: "ui-button-ghost", success: "ui-button-primary", dark: "ui-button-secondary",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  localOnly?: boolean;
  requiresWrite?: boolean;
  variant?: ButtonVariant;
  loading?: boolean;
}

export function Button({ variant = "primary", loading, className, children, disabled, localOnly, requiresWrite, title, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      disabled={disabled || loading || (localOnly && isDemoMode) || (requiresWrite && isDemoReadOnly)}
      title={localOnly && isDemoMode ? LOCAL_ONLY_MESSAGE : requiresWrite && isDemoReadOnly ? "Read-only demo: available when running locally." : title}
      className={cn(
        "ui-button",
        buttonStyles[variant],
        className
      )}
      {...rest}
    >
      {loading ? <Spinner className="h-4 w-4" /> : null}
      {children}
    </button>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <svg className={cn("animate-spin", className)} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

/* ---------- Cards & sections ---------- */

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("ui-panel", className)}>{children}</div>;
}

export function StatCard({ icon: Icon, label, value, sub }: {
  icon: LucideIcon; label: string; value: string | number; sub?: string;
  tone?: "indigo" | "emerald" | "amber" | "sky" | "violet" | "rose";
}) {
  return <Card className="flex items-start justify-between gap-3">
    <div className="min-w-0"><p className="metric-label">{label}</p><p className="metric-value mt-2">{value}</p>{sub && <p className="ui-hint mt-1">{sub}</p>}</div>
    <span className="metric-icon"><Icon className="h-[18px] w-[18px]" /></span>
  </Card>;
}

export function Section({ title, subtitle, action, className, children }: {
  title: string; subtitle?: string; action?: ReactNode; className?: string; children: ReactNode;
}) {
  const id = useId();
  return <section className={cn("ui-panel", className)} aria-labelledby={id}>
    <div className="panel-heading"><div className="min-w-0"><h2 className="panel-title" id={id}>{title}</h2>{subtitle && <p className="panel-description">{subtitle}</p>}</div>{action && <div className="flex flex-wrap items-center gap-2">{action}</div>}</div>
    {children}
  </section>;
}

/* ---------- Badges & dots ---------- */

type Tone = "gray" | "green" | "amber" | "red" | "blue" | "violet";

const badgeStyles: Record<Tone, string> = {
  gray: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  green: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30",
  amber: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/30",
  red: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:ring-rose-500/30",
  blue: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200 dark:bg-blue-500/10 dark:text-blue-300 dark:ring-blue-500/30",
  violet: "bg-cyan-50 text-cyan-700 ring-1 ring-inset ring-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-300 dark:ring-cyan-500/30",
};

export function Badge({ tone = "gray", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium", badgeStyles[tone], className)}>
      {tone === "green" && <Check className="h-3 w-3" aria-hidden="true" />}{typeof children === "string" ? children.replaceAll("_", " ") : children}
    </span>
  );
}

export function statusTone(status: string): Tone {
  const s = status.toLowerCase();
  if (["healthy", "completed", "success", "enriched", "active"].includes(s)) return "green";
  if (["degraded", "partial", "running", "pending"].includes(s)) return "amber";
  if (["failed", "unavailable", "error"].includes(s)) return "red";
  if (["not_configured", "skipped"].includes(s)) return "gray";
  return "blue";
}

export function HealthDot({ status }: { status: string }) {
  const color =
    status === "healthy" ? "bg-emerald-500"
    : status === "degraded" ? "bg-amber-500"
    : status === "unavailable" ? "bg-rose-500"
    : "bg-slate-300";
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span className={cn("absolute inline-flex h-full w-full animate-ping rounded-full opacity-60", color, status === "healthy" ? "" : "hidden")} />
      <span className={cn("relative inline-flex h-2.5 w-2.5 rounded-full", color)} />
    </span>
  );
}

const PROVIDER_META: Record<string, { label: string; tone: Tone }> = {
  google_places: { label: "Google Places", tone: "blue" },
  browser_discovery: { label: "Browser", tone: "violet" },
  mock: { label: "Mock", tone: "gray" },
  automatic: { label: "Automatic", tone: "green" },
  company_website: { label: "Website", tone: "amber" },
};

export function ProviderBadge({ provider }: { provider: string }) {
  const meta = PROVIDER_META[provider] ?? { label: provider, tone: "gray" as Tone };
  return <Badge tone={meta.tone}>{meta.label}</Badge>;
}

/* ---------- Forms ---------- */

export function Field({ label, hint, children, className }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  const id = useId();
  const child = isValidElement<{ id?: string; "aria-describedby"?: string }>(children) ? children : null;
  const inputId = child?.props.id ?? id;
  return <div className={cn("ui-field", className)}>
    <label htmlFor={inputId} className="ui-label">{label}</label>
    {child ? cloneElement(child, { id: inputId, "aria-describedby": [child.props["aria-describedby"], hint ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined }) : children}
    {hint && <span id={`${id}-hint`} className="ui-hint">{hint}</span>}
  </div>;
}
export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input aria-label={!props.id ? props["aria-label"] ?? props.placeholder : undefined} {...props} className={cn("ui-input", props.className)} />;
}
export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cn("ui-input pr-8", props.className)} />;
}
export function Toggle({ checked, onChange, label, disabled = false }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return <button type="button" role="switch" aria-checked={checked} disabled={disabled} onClick={() => onChange(!checked)} className="ui-switch disabled:opacity-50">
    <span className="switch-track" aria-hidden="true"><span className="switch-thumb" /></span><span>{label}</span>
  </button>;
}

/* ---------- Feedback ---------- */

export function ProgressBar({ value, max = 100, className }: { value: number; max?: number; className?: string }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div role="progressbar" aria-label="Progress" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} className={cn("h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle", className)}>
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("skeleton", className)} aria-hidden />;
}

export function SkeletonList({ rows = 5 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-2" role="status" aria-label="Loading results">
      <span className="sr-only">Loading results...</span>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-12 w-full" />
      ))}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  hint,
  action,
}: {
  icon: LucideIcon;
  title: string;
  hint?: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-subtle text-muted">
        <Icon className="h-6 w-6" />
      </span>
      <p className="font-medium text-slate-700 dark:text-slate-200">{title}</p>
      {hint ? <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">{hint}</p> : null}
      {action}
    </div>
  );
}

export function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(value).catch(() => undefined);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : label}
    </button>
  );
}

export function Completeness({ value }: { value: number }) {
  return (
    <span className="flex min-w-24 items-center gap-2">
      <ProgressBar value={value} className="h-1.5 flex-1" />
      <span className="text-xs tabular-nums text-slate-500">{value}%</span>
    </span>
  );
}

/* ---------- Missing data ---------- */

export function NotFound({ what }: { what: string }) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-dashed border-slate-300 bg-surface-subtle px-2 py-0.5 text-xs font-medium text-slate-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-500">
      {what} not found
    </span>
  );
}

/* ---------- Social presence icons ---------- */

/* ---------- Social presence icons ---------- */

// Brand marks drawn inline (lucide no longer ships brand icons). Stroke style
// matches lucide so they blend with the rest of the icon set.
function brandIcon(paths: ReactNode) {
  return function BrandMark({ className }: { className?: string }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden
      >
        {paths}
      </svg>
    );
  };
}

const FacebookIcon = brandIcon(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />);
const LinkedinIcon = brandIcon(
  <>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </>
);
const InstagramIcon = brandIcon(
  <>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </>
);
const YoutubeIcon = brandIcon(
  <>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.56 49.56 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </>
);
const XIcon = brandIcon(
  <path d="M4 4l16 16M20 4L4 20" />
);

type IconComponent = (props: { className?: string }) => React.JSX.Element;

const SOCIAL_PLATFORMS: { key: string; label: string; icon: IconComponent | LucideIcon; color: string }[] = [
  { key: "facebook", label: "Facebook", icon: FacebookIcon, color: "text-[#1877F2]" },
  { key: "linkedin", label: "LinkedIn", icon: LinkedinIcon, color: "text-[#0A66C2]" },
  { key: "instagram", label: "Instagram", icon: InstagramIcon, color: "text-[#E1306C]" },
  { key: "youtube", label: "YouTube", icon: YoutubeIcon, color: "text-[#FF0000]" },
  { key: "x", label: "X", icon: XIcon, color: "text-slate-900 dark:text-white" },
  { key: "whatsapp", label: "WhatsApp", icon: MessageCircle, color: "text-[#25D366]" },
  { key: "tiktok", label: "TikTok", icon: Music2, color: "text-slate-900 dark:text-white" },
  { key: "telegram", label: "Telegram", icon: Send, color: "text-[#229ED9]" },
  { key: "threads", label: "Threads", icon: AtSign, color: "text-slate-900 dark:text-white" },
  { key: "pinterest", label: "Pinterest", icon: Pin, color: "text-[#E60023]" },
];

export function SocialIcons({
  links,
  iconClass = "h-4 w-4",
}: {
  links?: { platform: string; url: string }[] | null;
  iconClass?: string;
}) {
  const found = new Map((links ?? []).map((s) => [s.platform.toLowerCase(), s.url]));
  if (found.size === 0) return <NotFound what="Social profiles" />;
  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-1" role="group" aria-label="Social media presence">
      {SOCIAL_PLATFORMS.filter(p => found.has(p.key)).map((p) => {
        const url = found.get(p.key);
        const Icon = p.icon;
        const icon = <Icon className={cn(iconClass, url ? p.color : "text-slate-300 dark:text-slate-700")} />;
        return url ? (
          <a
            key={p.key}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${p.label} profile`}
            title={`${p.label} found — open profile`}
            onClick={(e) => e.stopPropagation()}
            className="rounded p-[1px] transition  hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {icon}
          </a>
        ) : (
          <span key={p.key} title={`${p.label} not found`} className="rounded p-[1px]">
            {icon}
          </span>
        );
      })}
    </span>
  );
}

/* ---------- Two-tap delete confirm ---------- */

export function ConfirmButton({ onConfirm, title = "Delete", confirmTitle = "Confirm?", busy, className, compact = false, label }: {
  onConfirm: () => void | Promise<void>; title?: string; confirmTitle?: string; busy?: boolean; className?: string; compact?: boolean; label?: string;
}) {
  const [armed, setArmed] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => { if (!armed) return; const timer = setTimeout(() => setArmed(false), 5000); return () => clearTimeout(timer); }, [armed]);
  return <span className="inline-flex flex-col gap-1">
    <button type="button" aria-label={label ? armed ? `Confirm ${label.toLowerCase()}` : label : undefined} aria-live="polite" aria-busy={busy || pending || undefined}
      disabled={busy || pending || isDemoReadOnly} title={isDemoReadOnly ? "Deletion is disabled in this demo." : armed ? "Click again to confirm deletion" : label ?? title}
      className={cn("ui-button ui-button-danger", compact && !armed && "min-h-8 px-2 py-1.5", className)}
      onClick={async () => {
        setError(null);
        if (!armed) { setArmed(true); return; }
        setArmed(false); setPending(true);
        try { await onConfirm(); } catch (cause) { setError(cause instanceof Error ? cause.message : "Deletion failed. Please try again."); } finally { setPending(false); }
      }}>
      {busy || pending ? <Spinner className="h-3.5 w-3.5" /> : <Trash2 className="h-3.5 w-3.5" />}
      {armed ? compact ? "Confirm" : confirmTitle : compact ? <span className="sr-only">{title}</span> : title}
    </button>
    {error && <span role="alert" className="max-w-64 text-xs text-[var(--danger)]">{error}</span>}
  </span>;
}

"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AlertCircle, Info } from "lucide-react";
import { GrapperMark } from "@/components/brand-symbol";
import { cn } from "@/lib/cn";

export function PageHeader({ title, description, eyebrow }: { title: string; description?: ReactNode; eyebrow?: string }) {
  return <div className="page-header"><div>{eyebrow && <p className="page-eyebrow">{eyebrow}</p>}<h1>{title}</h1>{description && <div className="page-description">{description}</div>}</div><div className="workspace-motif" aria-hidden="true"><span className="motif-orbit"><i /></span><span className="motif-orbit motif-orbit-inner"><i /></span><span className="motif-mark"><GrapperMark variant="flat" width={30} height={30} /></span></div></div>;
}
export function Alert({ children, tone = "info", className }: { children: ReactNode; tone?: "info" | "warning" | "error"; className?: string }) {
  const Icon = tone === "info" ? Info : AlertCircle;
  return <div className={cn("ui-alert", className)} data-tone={tone} role={tone === "error" ? "alert" : "status"}><Icon className="mt-0.5 h-4 w-4" aria-hidden="true" /><div className="min-w-0">{children}</div></div>;
}
export function Tabs<T extends string>({ value, onChange, options, label, id }: { value: T; onChange: (value: T) => void; options: { value: T; label: string }[]; label: string; id: string }) {
  return <div role="tablist" aria-label={label} className="ui-tabs" onKeyDown={(event) => {
    const index = options.findIndex(o => o.value === value);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % options.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + options.length) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault(); onChange(options[next].value);
    document.getElementById(`${id}-${options[next].value}`)?.focus();
  }}>{options.map(option => <button type="button" role="tab" key={option.value} id={`${id}-${option.value}`} aria-selected={value === option.value} aria-controls={`${id}-panel-${option.value}`} tabIndex={value === option.value ? 0 : -1} onClick={() => onChange(option.value)} className="ui-tab">{option.label}</button>)}</div>;
}
export function Modal({ children, onClose, label, className }: { children: ReactNode; onClose: () => void; label: string; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; }, [onClose]);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => { dialog.close(); document.body.style.overflow = overflow; previous?.focus(); };
  }, []);
  return <dialog ref={ref} aria-label={label} className={cn("ui-dialog", className)} onCancel={(event) => { event.preventDefault(); closeRef.current(); }} onClick={event => { if (event.target === event.currentTarget) closeRef.current(); }}>{children}</dialog>;
}

export function ResourceNotice() {
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => { const onError = (event: Event) => setMessage(String((event as CustomEvent).detail)); window.addEventListener("grapper:request-error", onError); return () => window.removeEventListener("grapper:request-error", onError); }, []);
  if (!message) return null;
  return <Alert tone="error" className="mb-5"><div className="flex flex-wrap items-center gap-x-4 gap-y-2"><div><strong>Could not load workspace data.</strong><p>{message}</p></div><button className="ui-button ui-button-secondary" onClick={() => window.location.reload()}>Try again</button><button className="text-xs underline" onClick={() => setMessage(null)}>Dismiss</button></div></Alert>;
}

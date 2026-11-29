import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Bookmark, Building2, Check, ChevronDown, Download, FileSpreadsheet, Globe, Layers, LocateFixed, MapPin, Monitor, Search, SlidersHorizontal, Workflow } from "lucide-react";
import { Brand } from "@/components/brand";
import { GrapperMark } from "@/components/brand-symbol";
import { MotionToggle } from "@/components/motion";
import { LandingNavigation, LandingMotion } from "@/components/landing-navigation";
import { BRAND } from "@/lib/brand";
import { DEMO_RESULT_LIMIT, isDemoMode, isDemoReadOnly } from "@/lib/runtime-mode";

export const metadata: Metadata = {
  title: { absolute: "Grapper | Business discovery, connected." },
  description: BRAND.description,
  alternates: { canonical: BRAND.url },
};
const features = [
  { icon: Search, title: "Discover with direction", description: "Search by business type and location. Choose Google Places or browser discovery in your local workspace." },
  { icon: Globe, title: "Go beyond a business name", description: "Enrich business websites with available email addresses, phone numbers, and social profiles.", local: true },
  { icon: Layers, title: "Keep every search organized", description: "Group results into lead packs. Review each search on its own or explore all your businesses together." },
  { icon: LocateFixed, title: "Put your research on the map", description: "Explore saved business locations, or control a live map browser when running Grapper locally." },
  { icon: Bookmark, title: "Save your best searches", description: "Keep keyword, location, and discovery preferences together in reusable search recipes." },
  { icon: FileSpreadsheet, title: "Take the next step", description: "Choose the columns you need, merge selected packs, and download your research as CSV or Excel." },
];
const steps = [
  { number: "01", icon: Search, title: "Choose your search", text: "Start with a business type and a location. Pick the discovery method that fits your setup." },
  { number: "02", icon: SlidersHorizontal, title: "Build a clearer picture", text: "Review your leads, enrich available websites locally, and organize the details in a lead pack." },
  { number: "03", icon: Download, title: "Make it useful", text: "Filter, compare, and export the details you need for your next conversation." },
];
const faqs = [
  { question: "What can I do in the hosted demo?", answer: "Explore saved businesses, lead packs, saved searches, maps, and exports. The public demo is read-only by default. Live browser scraping and website enrichment run in local full mode." },
  { question: "Can I still use all the features locally?", answer: "Yes. The local workspace supports browser discovery, live map sessions, website enrichment, editing, and exports. Browser features need Chromium installed, and connected providers need their usual configuration." },
  { question: "Do I need a Google API key?", answer: "Google Places discovery requires your own API key. Local browser discovery can run without a Google Places key. API access and provider usage limits depend on your configuration." },
  { question: "Where does my research go?", answer: "Results are organized into lead packs and a shared business library. A hosted workspace uses your configured Supabase database. Locally, Grapper can use Supabase or its JSON file store." },
  { question: "Can I choose what goes into an export?", answer: "Yes. Export settings let you choose columns for CSV and Excel downloads. You can also export selected packs together and merge duplicate rows by a chosen field." },
];
function WorkflowPreview() {
  return <div className="landing-preview" role="img" aria-label="Illustration of the Grapper workflow: search by business type and location, organize business details in a lead pack, and export to CSV or Excel.">
    <div className="preview-orbit orbit-one" /><div className="preview-orbit orbit-two" />
    <div className="preview-window">
      <div className="preview-window-bar"><span className="flex items-center gap-2"><GrapperMark width={21} height={21} variant="flat" />Grapper workspace</span><span className="preview-label">Workflow preview</span></div>
      <div className="preview-window-body">
        <div className="flex items-center justify-between"><span className="preview-step">01 / DISCOVER</span><Search className="h-4 w-4 text-muted" /></div>
        <p className="mt-3 text-lg font-semibold tracking-tight text-foreground">Your next connection starts here.</p>
        <div className="preview-query"><Building2 className="h-4 w-4" /><span>Business type</span><span className="ml-auto text-muted">+</span><MapPin className="h-4 w-4" /><span>Location</span></div>
        <div className="preview-path"><i className="preview-flow-dot" /><span /><ArrowDown className="h-4 w-4" /><span /></div>
        <div className="preview-pack"><div className="flex items-center gap-3"><span className="preview-pack-icon"><Layers className="h-5 w-5" /></span><div><p className="font-semibold text-foreground">One organized lead pack</p><p className="mt-0.5 text-xs text-muted">Your search, with the details that matter</p></div></div><div className="preview-fields">{["Business", "Contact", "Website", "Location"].map(label => <span key={label}><Check className="h-3 w-3" />{label}</span>)}</div></div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><span className="preview-step">03 / TAKE IT FURTHER</span><span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)]"><Download className="h-3.5 w-3.5" />CSV & Excel <ArrowUpRight className="h-3.5 w-3.5" /></span></div>
      </div>
    </div>
    <div className="preview-floating"><span className="preview-floating-icon"><Workflow className="h-4 w-4" /></span><div><p className="text-xs font-semibold text-foreground">A clearer research workflow</p><p className="mt-0.5 text-xs text-muted">Discover. Enrich. Export.</p></div></div>
  </div>;
}
export default function LandingPage() {
  return <div className="landing">
    <LandingMotion />
    <a href="#main-content" className="skip-link">Skip to content</a>
    <LandingNavigation />
    <main id="main-content" tabIndex={-1}>
      <section className="landing-hero landing-container" aria-labelledby="hero-heading">
        <div className="landing-hero-copy animate-fade-up">
          <p className="landing-eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-current" />BUSINESS DISCOVERY, CONNECTED.</p>
          <h1 id="hero-heading">Discover businesses.<br /><span>Build connections.</span></h1>
          <p className="landing-lead">Bring business discovery, contact research, and organized lead packs into one focused workspace. Less scattered information. More clarity for what comes next.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3"><Link href="/dashboard" className="ui-button ui-button-primary landing-main-cta">{isDemoMode ? "Explore the workspace" : "Open your workspace"}<ArrowUpRight className="h-4 w-4" /></Link><a href="#how-it-works" className="ui-button ui-button-secondary landing-main-cta">See how it works<ArrowDown className="h-4 w-4" /></a></div>
          <p className="mt-4 max-w-lg text-xs leading-relaxed text-muted">{isDemoMode ? isDemoReadOnly ? "A read-only demo of your research workspace. Run locally for browser scraping and enrichment." : `Hosted searches use Google Places, with up to ${DEMO_RESULT_LIMIT} results per request. Run locally for browser features.` : "Full local operation. A lightweight hosted demo when you need to share your work."}</p>
          <div className="landing-hero-notes"><span><Layers className="h-4 w-4" />Organized lead packs</span><span><FileSpreadsheet className="h-4 w-4" />Flexible exports</span><span><Monitor className="h-4 w-4" />Local full mode</span><MotionToggle showLabel /></div>
        </div>
        <WorkflowPreview />
      </section>
      <div className="landing-principles"><div className="landing-container"><p>A connected workflow, from discovery to a useful business library.</p><div><span>Discover</span><span aria-hidden="true">/</span><span>Enrich</span><span aria-hidden="true">/</span><span>Organize</span><span aria-hidden="true">/</span><span>Export</span></div></div></div>
      <section id="features" className="landing-section landing-container" aria-labelledby="features-heading">
        <div className="landing-section-heading" data-reveal><p className="landing-eyebrow">BUILT AROUND YOUR RESEARCH</p><h2 id="features-heading">One workspace.<br />A clearer way to discover.</h2><p>Find the right businesses, bring the important details together, and keep your work ready to use.</p></div>
        <div className="landing-features">{features.map(({ icon: Icon, title, description, local }) => <article key={title} className="landing-feature" data-reveal><span className="landing-feature-icon"><Icon className="h-5 w-5" /></span><h3>{title}</h3><p>{description}</p>{local && <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted"><Monitor className="h-3.5 w-3.5" />Local full mode</span>}</article>)}</div>
      </section>
      <section id="how-it-works" className="landing-how" aria-labelledby="steps-heading"><div className="landing-container landing-section">
        <div className="landing-section-heading" data-reveal><p className="landing-eyebrow">FROM SEARCH TO SOMETHING USEFUL</p><h2 id="steps-heading">A simple flow.<br />Room for deeper research.</h2><p>Start with what you know. Build the picture as you go.</p></div>
        <div className="landing-steps">{steps.map(({ number, icon: Icon, title, text }) => <article className="landing-step" key={number} data-reveal><div className="landing-step-top"><span>{number}</span><Icon className="h-5 w-5" /></div><h3>{title}</h3><p>{text}</p></article>)}</div>
      </div></section>
      <section id="workspace-modes" className="landing-section landing-container" aria-labelledby="modes-heading">
        <div className="landing-section-heading" data-reveal><p className="landing-eyebrow">THE RIGHT WORKSPACE FOR THE MOMENT</p><h2 id="modes-heading">Work fully. Share thoughtfully.</h2><p>Use your local machine for the heavy work. Use the hosted demo to make your research easy to explore.</p></div>
        <div className="landing-modes">
          <article className="landing-mode" data-reveal><div className="flex items-center justify-between gap-3"><span className="landing-feature-icon"><Monitor className="h-5 w-5" /></span><span className="landing-mode-label">FULL CAPABILITY</span></div><h3>Local workspace</h3><p>The full Grapper experience, running on your own setup.</p><ul>{["Keyword and location searches", "Live browser and map sessions", "Website contact enrichment", "Editing, lead packs, and exports"].map(text => <li key={text}><Check className="h-4 w-4" />{text}</li>)}</ul><p className="landing-mode-note">Browser features require Chromium. Google Places requires your own API key.</p><Link href="/settings" className="ui-button ui-button-secondary">View workspace setup<ArrowUpRight className="h-4 w-4" /></Link></article>
          <article className="landing-mode landing-mode-demo" data-reveal><div className="flex items-center justify-between gap-3"><span className="landing-feature-icon"><Globe className="h-5 w-5" /></span><span className="landing-mode-label">MADE TO EXPLORE</span></div><h3>Hosted demo</h3><p>A lighter workspace for presenting and exploring saved research.</p><ul>{["Saved businesses and lead packs", "Map explorer and saved searches", "CSV and Excel exports", "Read-only by default"].map(text => <li key={text}><Check className="h-4 w-4" />{text}</li>)}</ul><p className="landing-mode-note">Live scraping and enrichment stay local. Optional Google API searches are limited.</p><Link href="/dashboard" className="ui-button ui-button-primary">Explore the workspace<ArrowUpRight className="h-4 w-4" /></Link></article>
        </div>
      </section>
      <section className="landing-faq landing-container" aria-labelledby="faq-heading"><div className="landing-section-heading" data-reveal><p className="landing-eyebrow">A FEW THINGS TO KNOW</p><h2 id="faq-heading">Clear before you start.</h2><p>How Grapper fits into your workflow.</p></div><div className="landing-faq-list" data-reveal>{faqs.map(({ question, answer }) => <details key={question}><summary>{question}<ChevronDown className="h-4 w-4" aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>
      <section className="landing-container landing-last-section"><div className="landing-final-cta" data-reveal><GrapperMark variant="white" width={54} height={54} /><div><p className="landing-eyebrow">YOUR NEXT CONNECTION STARTS HERE</p><h2>Bring your research together.</h2><p>One place to discover, organize, and move forward.</p></div><Link href="/dashboard" className="ui-button landing-final-button">Open Grapper<ArrowUpRight className="h-4 w-4" /></Link></div></section>
    </main>
    <footer className="landing-footer"><div className="landing-container"><div><Brand /><p className="mt-4 text-sm text-muted">{BRAND.tagline}</p></div><nav aria-label="Footer navigation"><a href="#features">Features</a><a href="#workspace-modes">Workspace modes</a><Link href="/dashboard">Workspace<ArrowUpRight className="h-3.5 w-3.5" /></Link><a href="/brand/grapper-brand-kit.zip" download>Brand kit<Download className="h-3.5 w-3.5" /></a></nav></div><div className="landing-container landing-footer-bottom"><span>Grapper / Business discovery & research</span><a href={BRAND.url} className="inline-flex items-center gap-1.5">mygrapper.vercel.app<ArrowUpRight className="h-3.5 w-3.5" /></a></div></footer>
  </div>;
}

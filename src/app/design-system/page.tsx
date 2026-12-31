import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, AlertTriangle, Loader2, WifiOff, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import { PROJECTS } from "@/data/niraj";

export const metadata: Metadata = {
  title: "Design System Proof — 100+ Component System & Tokens | Niraj Kumar — AI Product Designer",
  description:
    "Live interactive proof of Niraj Kumar's semantic design tokens, typography scale, 7-state edge-case coverage, and production UI components used across clinical tablets and web dashboards.",
  alternates: {
    canonical: "https://nirajportfolio-three.vercel.app/design-system",
  },
  openGraph: {
    title: "Design System Proof — 100+ Component System | Niraj Kumar — AI Product Designer",
    description:
      "Semantic color & type tokens, 7-state component matrix (Ideal, Empty, Loading, Error, Offline, Partial, Overflow), and real product system previews.",
    url: "https://nirajportfolio-three.vercel.app/design-system",
    images: ["/behance/di-health/system.webp"],
  },
};

const COLOR_TOKENS = [
  { name: "--bg", hex: "#0A0A0A / #FAFAFA", role: "Primary Canvas Surface" },
  { name: "--card", hex: "#111114 / #FFFFFF", role: "Elevated Card Container" },
  { name: "--fg", hex: "#F5F5F4 / #0F172A", role: "Primary Ink & Headings (AAA)" },
  { name: "--muted", hex: "#A1A1AA / #475569", role: "Body Copy (WCAG AA)" },
  { name: "--sel", hex: "#007AFF", role: "Primary Action / Clinical Focus" },
  { name: "--green", hex: "#10B981", role: "Verified / Active / Completed" },
  { name: "--amber", hex: "#D97706", role: "Pending / Attention / Target" },
  { name: "--rose", hex: "#E11D48", role: "SOS / Critical Alert / Destructive" },
];

const EDGE_STATES = [
  { state: "01 · Ideal", desc: "Populated clinical card with clear hierarchy & primary CTA.", icon: CheckCircle2, tone: "var(--green)" },
  { state: "02 · Empty", desc: "Calm zero-state with direct recovery action—never a blank screen.", icon: Layers, tone: "var(--muted)" },
  { state: "03 · Loading", desc: "Layout-matched skeleton heights preventing CLS jumps on clinic Wi-Fi.", icon: Loader2, tone: "var(--sel)" },
  { state: "04 · Error", desc: "Inline actionable message preserving form inputs on validation failure.", icon: AlertTriangle, tone: "var(--rose)" },
  { state: "05 · Offline", desc: "Local queue indicator retaining unsynced records until network returns.", icon: WifiOff, tone: "var(--amber)" },
  { state: "06 · Partial", desc: "Graceful fallback when secondary lab or vitals data is incomplete.", icon: Layers, tone: "var(--muted)" },
  { state: "07 · Overflow", desc: "Multi-line truncation and Auto-Layout wrap rules for long Indian names.", icon: Layers, tone: "var(--fg)" },
];

export default function DesignSystemPage() {
  const diHealth = PROJECTS.find((p) => p.slug === "di-health-hospital-system");

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--fg)] flex flex-col relative">
      <CommandPalette />
      <Navbar />

      <main className="w-full flex flex-col">
        <section className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />

            <div className="px-5 sm:px-8 py-3.5 border-b border-[var(--line)] flex items-center justify-between gap-4">
              <Link
                href="/#about"
                className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--muted)] hover:text-[var(--fg)] no-underline"
              >
                <ArrowLeft size={13} />
                <span>Back to Portfolio</span>
              </Link>
              <span className="pill">DESIGN SYSTEM PROOF</span>
            </div>

            <div className="pad space-y-5">
              <div className="space-y-2">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
                  FIGMA AUTO-LAYOUT · SEMANTIC VARIABLES · WCAG 2.1 AA
                </div>
                <h1 className="font-serif text-[40px] sm:text-[52px] font-normal leading-none tracking-[-0.01em] text-[var(--fg)] m-0">
                  100+ Component Design System
                </h1>
                <p className="text-[14.5px] leading-[1.65] text-[var(--muted)] max-w-[640px] m-0">
                  Built and maintained at ICEM Infonet (Jun 2023 – Sep 2026) across the Hospital Patient Management System (20+ tablet &amp; web screens) and adapted into this portfolio’s blueprint token architecture.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link href="/work/di-health-hospital-system" className="btn-bp btn-bp-accent no-underline">
                  <span>View Hospital System Case Study</span>
                  <ArrowUpRight size={13} />
                </Link>
                <span className="tag font-mono text-[11px]">
                  Live Tokenized Architecture Proof
                </span>
                {/* Placeholder: [FIGMA_DESIGN_SYSTEM_LINK] */}
              </div>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* Semantic Color & Typography Tokens */}
        <section className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>Semantic Color &amp; Type Tokens</h2>
              <span className="pill">VARIABLES</span>
            </div>
            <div className="pad space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COLOR_TOKENS.map((tok) => (
                  <div key={tok.name} className="bp-card p-3.5 flex items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="font-mono text-[12px] font-semibold text-[var(--fg)]">{tok.name}</div>
                      <div className="text-[12px] text-[var(--muted)]">{tok.role}</div>
                    </div>
                    <span className="font-mono text-[10.5px] text-[var(--soft)] shrink-0">{tok.hex}</span>
                  </div>
                ))}
              </div>

              <div className="bp-card p-4 space-y-2.5">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
                  Typography Scale &amp; Product Pairing
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
                  <div>
                    <div className="font-serif text-[22px] text-[var(--fg)]">Instrument Serif</div>
                    <div className="text-[12px] text-[var(--muted)]">Display &amp; editorial hierarchy</div>
                  </div>
                  <div>
                    <div className="font-sans font-semibold text-[18px] text-[var(--fg)]">Inter / Nunito Sans</div>
                    <div className="text-[12px] text-[var(--muted)]">Dense clinical tables &amp; mobile UI</div>
                  </div>
                  <div>
                    <div className="font-mono text-[15px] text-[var(--fg)]">JetBrains Mono 12px</div>
                    <div className="text-[12px] text-[var(--muted)]">Tabular metrics, tokens &amp; status badges</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* Live Component Variants & 7-State Coverage */}
        <section id="states" className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>Component Variants &amp; 7-State Matrix</h2>
              <span className="pill">GOVERNANCE</span>
            </div>
            <div className="pad space-y-5">
              {/* Interactive UI Specimen */}
              <div className="bp-card p-4 space-y-4">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
                  Live Production Specimens (Buttons · Status Pills · Input)
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button type="button" className="btn-bp btn-bp-accent">Primary Action</button>
                  <button type="button" className="btn-bp">Secondary Button</button>
                  <span className="pill pill-live">Active Queue</span>
                  <span className="pill pill-amber">Pending Review</span>
                  <span className="tag">Tag · Metadata</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    readOnly
                    value="Sample Input: Patient ID #OPD-204"
                    aria-label="Sample design system input"
                    className="w-full px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--canvas)] text-[12.5px] text-[var(--fg)] font-mono"
                  />
                  <input
                    type="text"
                    readOnly
                    value="Error State: Enter valid dosage slot"
                    aria-label="Sample design system error input"
                    className="w-full px-3 py-2 rounded-lg border border-[var(--rose)] bg-[var(--canvas)] text-[12.5px] text-[var(--rose)] font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EDGE_STATES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.state} className="bp-card p-3.5 space-y-1">
                      <div className="flex items-center gap-2 font-mono text-[11.5px] font-semibold" style={{ color: item.tone }}>
                        <Icon size={13} />
                        <span>{item.state}</span>
                      </div>
                      <p className="text-[12.5px] leading-[1.55] text-[var(--muted)] m-0">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* Real Product Figma Screenshot */}
        <section className="band">
          <div className="col">
            <span className="reg-dot tl" />
            <span className="reg-dot tr" />
            <span className="reg-dot bl" />
            <span className="reg-dot br" />
            <div className="sec-head border-b border-[var(--line)]">
              <h2>Real Library Proof (Hospital System)</h2>
              <span className="pill">PRODUCTION UI</span>
            </div>
            <div className="pad space-y-4">
              <p className="text-[13.5px] leading-[1.6] text-[var(--muted)] m-0">
                Color tokens, Nunito Sans type scale, and clinical badges applied across the {diHealth?.title ?? "Hospital Patient Management System"} (20+ tablet &amp; web screens) and this portfolio system.
              </p>
              <div className="rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--card)]">
                <img
                  src="/behance/di-health/system.webp"
                  alt="Hospital Patient Management System Figma color and typography library"
                  className="w-full h-auto block"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-[var(--line)] bg-[var(--card)]">
                <img
                  src="/behance/di-health/ui-prescription.webp"
                  alt="Hospital System reusable Dose 1 / Dose 2 prescription configurator components"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

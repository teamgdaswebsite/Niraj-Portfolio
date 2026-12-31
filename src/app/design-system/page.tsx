"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import CommandPalette from "@/components/CommandPalette";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";

const COLOR_TOKENS = [
  { name: "--bg", role: "Canvas Background", hex: "#0B0B0D", swatch: "var(--bg)" },
  { name: "--card", role: "Elevated Surface", hex: "#131317", swatch: "var(--card)" },
  { name: "--fg", role: "Primary Ink", hex: "#F4F4F6", swatch: "var(--fg)" },
  { name: "--muted", role: "Secondary Copy", hex: "#A1A1AA", swatch: "var(--muted)" },
  { name: "--sel", role: "Interactive Accent", hex: "#3B82F6", swatch: "var(--sel)" },
  { name: "--green", role: "Live / Success", hex: "#10B981", swatch: "var(--green)" },
];

const TYPE_TOKENS = [
  { token: "display / serif", spec: "Instrument Serif · 40px / 1.1", sample: "AI Product Designer" },
  { token: "heading / section", spec: "Inter SemiBold · 22px / 1.2", sample: "Case Studies & Systems" },
  { token: "body / default", spec: "Inter Regular · 14.5px / 1.65", sample: "Designing calm, clear flows from discovery to shipped UI." },
  { token: "mono / metadata", spec: "JetBrains Mono · 11px / 1.4", sample: "FIGMA · AUTO LAYOUT · VARIABLES" },
];

const USAGE_RULES = [
  {
    title: "01 · When to use variants vs. new components",
    body: "Use a variant property (size, tone, state) whenever layout anatomy stays identical. Create a new component only when slot structure or interaction semantics diverge.",
  },
  {
    title: "02 · 4px / 8px Auto Layout spacing scale",
    body: "All internal padding and gaps snap to 4px, 8px, 12px, 16px, 24px, or 32px tokens — never arbitrary pixel offsets — keeping responsive frames predictable in Dev Mode.",
  },
  {
    title: "03 · Naming convention (category / component / variant / state)",
    body: "Components and variables follow slash-separated naming (e.g., action/button/primary/hover, surface/card/elevated) so Figma Variables map cleanly to CSS custom properties.",
  },
  {
    title: "04 · Mandatory state coverage before handoff",
    body: "Interactive components ship with Default, Hover, Focus, Active, and Disabled states documented alongside Empty and Error states for containers.",
  },
];

export default function DesignSystemPage() {
  const [btnState, setBtnState] = useState<"default" | "hover" | "focus" | "disabled">("default");
  const [inputVal, setInputVal] = useState("Caregiver OS — Tablet Rx");
  const [navTab, setNavTab] = useState("Overview");

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--fg)] flex flex-col relative">
      <SmoothScroll />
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
                href="/"
                className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--muted)] hover:text-[var(--fg)] no-underline"
              >
                <ArrowLeft size={13} />
                <span>Portfolio</span>
              </Link>
              <span className="pill">100+ COMPONENTS · FIGMA SYSTEM</span>
            </div>

            <div className="pad space-y-3">
              <h1 className="font-serif text-[38px] sm:text-[48px] font-normal leading-none tracking-[-0.01em] text-[var(--fg)] m-0">
                Design System Proof
              </h1>
              <p className="text-[14.5px] leading-[1.65] text-[var(--muted)] max-w-[640px] m-0">
                Live component grammar, semantic color &amp; typography tokens, Auto Layout rules, and interactive state variants powering the 100+ component Figma Design System. Reused across DI Health, Caregiver OS, and portfolio UI components.
              </p>
              <div className="pt-1">
                <span className="btn-bp border-dashed font-mono text-[12px] text-[var(--muted)]">
                  Figma Library · [FIGMA_DESIGN_SYSTEM_LINK]
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 1. Color & Type Tokens */}
        <section className="band">
          <div className="col">
            <div className="sec-head border-b border-[var(--line)]">
              <h2>01 · Color &amp; Type Tokens</h2>
              <span className="font-mono text-[10.5px] text-[var(--soft)]">
                FIGMA VARIABLES
              </span>
            </div>

            <div className="pad space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {COLOR_TOKENS.map((c) => (
                  <div key={c.name} className="bp-card p-3 flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-lg border border-[var(--line)] shrink-0"
                      style={{ backgroundColor: c.swatch }}
                    />
                    <div className="min-w-0">
                      <div className="font-mono text-[11.5px] text-[var(--fg)] truncate">
                        {c.name}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] truncate">
                        {c.role}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border border-[var(--line)] rounded-xl divide-y divide-[var(--line)] bg-[var(--card)]">
                {TYPE_TOKENS.map((t) => (
                  <div key={t.token} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="font-mono text-[11px] text-[var(--sel)]">{t.token}</div>
                      <div className="font-mono text-[10.5px] text-[var(--soft)]">{t.spec}</div>
                    </div>
                    <div className="text-[14px] text-[var(--fg)]">{t.sample}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 2. Component Examples & Variants / States */}
        <section className="band">
          <div className="col">
            <div className="sec-head border-b border-[var(--line)]">
              <h2>02 · Component Examples &amp; States</h2>
              <span className="font-mono text-[10.5px] text-[var(--soft)]">
                AUTO LAYOUT · VARIANTS
              </span>
            </div>

            <div className="pad grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Buttons + States */}
              <div className="bp-card p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[var(--soft)]">BUTTONS / STATES</span>
                  <div className="flex gap-1">
                    {(["default", "hover", "focus", "disabled"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setBtnState(s)}
                        className={`px-2 py-0.5 rounded font-mono text-[10px] cursor-pointer ${
                          btnState === s
                            ? "bg-[var(--fg)] text-[var(--bg)]"
                            : "bg-[var(--chip)] text-[var(--muted)]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={btnState === "disabled"}
                    className={`btn-bp btn-bp-accent ${
                      btnState === "focus" ? "ring-2 ring-[var(--sel)]" : ""
                    } ${btnState === "hover" ? "opacity-90" : ""} disabled:opacity-40`}
                  >
                    Primary Action
                  </button>
                  <button
                    type="button"
                    disabled={btnState === "disabled"}
                    className="btn-bp disabled:opacity-40"
                  >
                    Secondary
                  </button>
                </div>
              </div>

              {/* Inputs */}
              <div className="bp-card p-4 space-y-2.5">
                <div className="font-mono text-[11px] text-[var(--soft)]">INPUT / CONTROL</div>
                <label className="block space-y-1">
                  <span className="text-[11.5px] font-medium text-[var(--muted)]">
                    Component Name
                  </span>
                  <input
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[var(--line)] bg-[var(--bg)] text-[13px] text-[var(--fg)] outline-none focus:border-[var(--sel)]"
                  />
                </label>
              </div>

              {/* Card Specimen */}
              <div className="bp-card p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="pill pill-live">
                    <Check size={10} />
                    ACTIVE
                  </span>
                  <span className="font-mono text-[10px] text-[var(--soft)]">CARD / ELEVATED</span>
                </div>
                <div className="text-[14.5px] font-semibold text-[var(--fg)]">
                  Patient Token Card
                </div>
                <p className="text-[12.5px] text-[var(--muted)] m-0">
                  Built with Auto Layout (16px padding, 8px vertical gap) and semantic surface variables.
                </p>
              </div>

              {/* Navigation Specimen */}
              <div className="bp-card p-4 space-y-3">
                <div className="font-mono text-[11px] text-[var(--soft)]">NAVIGATION / TABS</div>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--chip)] border border-[var(--line)] w-fit">
                  {["Overview", "Tokens", "Specs"].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setNavTab(tab)}
                      className={`px-3 py-1 rounded-[6px] text-[12px] cursor-pointer ${
                        navTab === tab
                          ? "bg-[var(--fg)] text-[var(--bg)] font-semibold"
                          : "text-[var(--muted)] bg-transparent"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="spacer" />

        {/* 3. Usage Rules & Figma Library Placeholder */}
        <section className="band">
          <div className="col">
            <div className="sec-head border-b border-[var(--line)]">
              <h2>03 · Usage Rules &amp; Figma Library</h2>
              <span className="font-mono text-[10.5px] text-[var(--soft)]">
                DEV MODE HANDOFF
              </span>
            </div>

            <div className="pad space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {USAGE_RULES.map((rule) => (
                  <div key={rule.title} className="bp-card p-4 space-y-1.5">
                    <div className="text-[13.5px] font-semibold text-[var(--fg)]">
                      {rule.title}
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-[var(--muted)] m-0">
                      {rule.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bp-card p-5 border-dashed text-center space-y-1.5">
                <div className="font-mono text-[12px] text-[var(--fg)]">
                  [ADD: Figma library screenshots]
                </div>
                <p className="text-[12.5px] text-[var(--muted)] m-0">
                  Figma Variables table, 100+ component master sheet, and Dev Mode inspection captures can be embedded here.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

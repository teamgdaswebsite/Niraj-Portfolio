"use client";

import { useState } from "react";
import { ArrowUpRight, Figma, Sparkles, Code2, CheckCircle2 } from "lucide-react";
import { CREDENTIALS } from "@/data/niraj";
import { sfx } from "@/lib/sound";

export default function AboutSection() {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [pinnedKey, setPinnedKey] = useState<string | null>(null);
  const [widgetPose, setWidgetPose] = useState<"idle" | "hover">("idle");

  const activeKey = pinnedKey || hoveredKey;
  const activeCred = activeKey ? CREDENTIALS[activeKey] : null;

  const triggerBadge = (k: string) => {
    setPinnedKey((prev) => (prev === k ? null : k));
    sfx.play("select");
  };

  return (
    <section id="about" className="band">
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        <div className="sec-head border-b border-[var(--line)]">
          <h2>About</h2>
        </div>

        <div className="pad relative flex flex-col md:flex-row items-start justify-between gap-6">
          <ul className="space-y-3.5 text-[14.5px] leading-[1.65] text-[var(--muted)] list-none p-0 m-0 flex-1">
            <li>
              <strong className="font-semibold text-[var(--fg)]">
                Senior UI/UX &amp; Product Designer
              </strong>{" "}
              with 3.5+ years shipping end-to-end web, tablet, and mobile products
              across{" "}
              <strong className="font-semibold text-[var(--fg)]">
                HealthTech, Travel &amp; Social Impact
              </strong>{" "}
              (ICEM Infonet · Acad Plaza).
            </li>

            <li>
              Architected a{" "}
              <button
                type="button"
                onMouseEnter={() => setHoveredKey("systems")}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => triggerBadge("systems")}
                className="inline-flex items-center gap-1 font-semibold text-[var(--fg)] border-b border-dotted border-[var(--fg)]/60 hover:text-[var(--sel)] cursor-pointer bg-transparent p-0"
              >
                <Figma size={13} />
                100+ component Figma Design System
              </button>{" "}
              with Auto-Layout, Variables &amp; Semantic Tokens — cutting
              design-to-dev handoff time by{" "}
              <strong className="font-semibold text-[var(--fg)]">~35%</strong> and
              UI QA rework by ~30%.
            </li>

            <li>
              Backed by{" "}
              <button
                type="button"
                onMouseEnter={() => setHoveredKey("research")}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => triggerBadge("research")}
                className="inline-flex items-center gap-1 font-semibold text-[var(--fg)] border-b border-dotted border-[var(--fg)]/60 hover:text-[var(--sel)] cursor-pointer bg-transparent p-0"
              >
                <Sparkles size={13} />
                30+ user interviews &amp; 100+ research hours
              </button>{" "}
              alongside{" "}
              <button
                type="button"
                onMouseEnter={() => setHoveredKey("accessibility")}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => triggerBadge("accessibility")}
                className="inline-flex items-center gap-1 font-semibold text-[var(--fg)] border-b border-dotted border-[var(--fg)]/60 hover:text-[var(--sel)] cursor-pointer bg-transparent p-0"
              >
                <CheckCircle2 size={13} />
                WCAG 2.1 AA Accessibility
              </button>{" "}
              standards across Framer, ProtoPie &amp; Miro.
            </li>

            <li>
              Computer Science graduate (
              <button
                type="button"
                onMouseEnter={() => setHoveredKey("mca")}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() => triggerBadge("mca")}
                className="inline-flex items-center gap-1 font-semibold text-[var(--fg)] border-b border-dotted border-[var(--fg)]/60 hover:text-[var(--sel)] cursor-pointer bg-transparent p-0"
              >
                <Code2 size={13} />
                MCA &amp; BCA
              </button>
              ) — fluent in Flexbox, responsive constraints, API states, and clean
              engineering handoffs.
            </li>
          </ul>

          {/* Interactive Pixel-Craft Isometric Companion Widget (hover to animate) */}
          <div
            onMouseEnter={() => {
              setWidgetPose("hover");
              sfx.play("tap");
            }}
            onMouseLeave={() => setWidgetPose("idle")}
            className="w-[156px] h-[180px] shrink-0 rounded-xl border border-[var(--line)] bg-[var(--card)] p-3 flex flex-col items-center justify-between self-center md:self-end cursor-pointer"
          >
            <span className="font-mono text-[9.5px] uppercase tracking-wider text-[var(--soft)]">
              {widgetPose === "hover" ? "shipping tokens..." : "hover sprite"}
            </span>
            <svg
              viewBox="0 0 120 110"
              className="w-24 h-24 transition-transform duration-300"
              style={{
                transform:
                  widgetPose === "hover"
                    ? "translateY(-5px) scale(1.06)"
                    : "translateY(0)",
              }}
            >
              {/* Desk */}
              <rect
                x="14"
                y="84"
                width="92"
                height="6"
                rx="3"
                fill="var(--line)"
              />
              {/* Monitor */}
              <rect
                x="30"
                y="34"
                width="60"
                height="40"
                rx="6"
                fill="var(--bg)"
                stroke="var(--fg)"
                strokeWidth="2.5"
              />
              {/* Animated Figma nodes inside screen */}
              <rect
                x="38"
                y="43"
                width="20"
                height="10"
                rx="2"
                fill={widgetPose === "hover" ? "var(--sel)" : "var(--amber)"}
              />
              <rect
                x="38"
                y="57"
                width="44"
                height="8"
                rx="2"
                fill="var(--green)"
                opacity="0.75"
              />
              <circle
                cx="72"
                cy="48"
                r="5"
                fill={widgetPose === "hover" ? "var(--ai)" : "var(--muted)"}
              />
              {/* Stand */}
              <rect x="54" y="74" width="12" height="10" fill="var(--fg)" />
            </svg>
            <span className="font-mono text-[10px] text-[var(--muted)]">
              Figma ↔ Code
            </span>
          </div>
        </div>

        {/* Hover / Pinned Credential Preview Card (Exact Scrimba-style preview) */}
        {activeCred && (
          <div className="px-5 sm:px-8 pb-6">
            <div className="bp-card p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1 max-w-[500px]">
                <div className="flex items-center gap-2">
                  <span className="pill pill-live">CREDENTIAL</span>
                  <span className="font-mono text-[11px] text-[var(--soft)]">
                    {activeCred.year} ·{" "}
                    {pinnedKey ? "Pinned (click term to unpin)" : "Click to pin"}
                  </span>
                </div>
                <div className="text-[14px] font-semibold text-[var(--fg)]">
                  {activeCred.label} — {activeCred.issuer}
                </div>
                <p className="text-[12.5px] text-[var(--muted)] m-0">
                  {activeCred.detail}
                </p>
              </div>
              <a
                href={activeCred.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-bp no-underline shrink-0"
              >
                <span>Verify</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

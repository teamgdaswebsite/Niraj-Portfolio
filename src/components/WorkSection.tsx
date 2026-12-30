"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Layers } from "lucide-react";
import { PROJECTS } from "@/data/niraj";
import { sfx } from "@/lib/sound";

type WorkTab = "ux" | "ai-app";

export default function WorkSection() {
  const [tab, setTab] = useState<WorkTab>("ux");

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#ai-apps") {
        setTab("ai-app");
        const el = document.getElementById("work");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
    syncFromHash();

    const onSwitch = (e: Event) => {
      const detail = (e as CustomEvent<WorkTab>).detail;
      if (detail === "ux" || detail === "ai-app") {
        setTab(detail);
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("switch-work-tab", onSwitch);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("switch-work-tab", onSwitch);
    };
  }, []);

  const uxProjects = PROJECTS.filter((p) => (p.kind ?? "ux") === "ux");
  const aiApps = PROJECTS.filter((p) => p.kind === "ai-app");
  const activeList = tab === "ai-app" ? aiApps : uxProjects;

  const featured = activeList[0];
  const rest = activeList.slice(1);

  return (
    <section id="work" className="band">
      <div id="ai-apps" className="sr-only" aria-hidden="true" />
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        {/* Header with UX Case Studies | AI Apps Tabs */}
        <div className="sec-head border-b border-[var(--line)] flex-wrap gap-3">
          <div className="flex items-center gap-2 p-1 rounded-lg bg-[var(--chip)] border border-[var(--line)]">
            <button
              type="button"
              onClick={() => {
                setTab("ux");
                sfx.play("tap");
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12.5px] cursor-pointer transition-colors ${
                tab === "ux"
                  ? "font-semibold bg-[var(--fg)] text-[var(--bg)]"
                  : "font-medium text-[var(--muted)] hover:text-[var(--fg)] bg-transparent"
              }`}
            >
              <Layers size={13} />
              <span>UX Case Studies</span>
              <span className="font-mono text-[10px] opacity-75">
                ({uxProjects.length})
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTab("ai-app");
                sfx.play("tap");
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] text-[12.5px] cursor-pointer transition-colors ${
                tab === "ai-app"
                  ? "font-semibold bg-[var(--fg)] text-[var(--bg)]"
                  : "font-medium text-[var(--muted)] hover:text-[var(--fg)] bg-transparent"
              }`}
            >
              <Sparkles size={13} />
              <span>AI Apps</span>
              <span className="font-mono text-[10px] opacity-75">
                ({aiApps.length})
              </span>
            </button>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
            {tab === "ai-app"
              ? "END-TO-END AI PRODUCTS · 2026"
              : "SELECTED UX WORK · 2022 — 2026"}
          </span>
        </div>

        <div className="pad space-y-4">
          {/* Featured Full-Width Card */}
          {featured && (
            <Link
              href={`/work/${featured.slug}`}
              onClick={() => sfx.play("open")}
              className="bp-card overflow-hidden grid grid-cols-1 md:grid-cols-[1.05fr_1.15fr] no-underline group"
            >
              <div className="relative h-[200px] md:h-[240px] bg-[var(--canvas)] border-b md:border-b-0 md:border-r border-[var(--line)] overflow-hidden p-3 flex items-center justify-center">
                <img
                  src={featured.coverImage}
                  alt={featured.title}
                  className={
                    featured.interactiveUrl
                      ? "h-full w-auto max-w-full object-contain rounded-xl border border-[var(--line)] shadow-sm group-hover:scale-[1.03] transition-transform duration-500"
                      : "w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  }
                />
              </div>

              <div className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="pill pill-amber">{featured.badge}</span>
                    <span className="pill">{featured.category}</span>
                    <span className="pill tabular-nums">{featured.year}</span>
                  </div>

                  <div className="flex items-start justify-between gap-2 pt-1">
                    <h3 className="text-[18px] font-semibold tracking-[0.005em] text-[var(--fg)] m-0">
                      {featured.title}
                    </h3>
                    <ArrowUpRight
                      size={15}
                      className="text-[var(--soft)] group-hover:text-[var(--fg)] shrink-0 mt-1"
                    />
                  </div>

                  <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                    {featured.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
                  {featured.kpis.slice(0, 2).map((k) => (
                    <span key={k.label} className="tag tabular-nums">
                      {k.value} {k.label.toLowerCase()}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          )}

          {/* Remaining Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {rest.map((proj) => (
              <Link
                key={proj.slug}
                href={`/work/${proj.slug}`}
                onClick={() => sfx.play("open")}
                className="bp-card overflow-hidden flex flex-col justify-between no-underline group"
              >
                <div
                  className={`relative h-[180px] bg-[var(--canvas)] border-b border-[var(--line)] overflow-hidden ${
                    proj.interactiveUrl ? "p-3 flex items-center justify-center" : ""
                  }`}
                >
                  <img
                    src={proj.coverImage}
                    alt={proj.title}
                    loading="lazy"
                    className={
                      proj.interactiveUrl
                        ? "h-full w-auto max-w-full object-contain rounded-lg border border-[var(--line)] shadow-sm group-hover:scale-[1.04] transition-transform duration-500"
                        : `w-full h-full object-cover ${
                            proj.coverPosition ?? "object-center"
                          } group-hover:scale-[1.04] transition-transform duration-500`
                    }
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="pill">{proj.category}</span>
                      <span className="pill tabular-nums">{proj.year}</span>
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[16px] font-semibold tracking-[0.005em] text-[var(--fg)] m-0">
                        {proj.title}
                      </h3>
                      <ArrowUpRight
                        size={14}
                        className="text-[var(--soft)] group-hover:text-[var(--fg)] shrink-0 mt-0.5"
                      />
                    </div>

                    <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                      {proj.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
                    {proj.tools.slice(0, 3).map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}

            {/* Archive Card in UX Tab */}
            {tab === "ux" && (
              <a
                href="https://www.behance.net/nirajkumar430"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfx.play("open")}
                className="bp-card p-5 flex flex-col justify-between gap-4 no-underline group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="pill pill-amber">ARCHIVE</span>
                    <span className="pill">BEHANCE</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2">
                    <h3 className="font-serif text-[26px] font-normal leading-tight text-[var(--fg)] m-0">
                      Full Behance Case Study Archive
                    </h3>
                    <ArrowUpRight
                      size={16}
                      className="text-[var(--soft)] group-hover:text-[var(--fg)] shrink-0"
                    />
                  </div>
                  <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                    Explore complete multi-slide UI/UX decks, wireframes, design
                    systems, and visual explorations on Behance.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
                  <span className="tag">4+ Full Case Studies</span>
                  <span className="tag">Figma Systems</span>
                </div>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

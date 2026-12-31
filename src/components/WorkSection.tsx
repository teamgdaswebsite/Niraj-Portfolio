"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, LIVE_PROJECTS } from "@/data/niraj";
import { sfx } from "@/lib/sound";

const CASE_STUDY_SLUGS = [
  "di-health-hospital-system",
  "umeed-foundation",
  "hourly-rooms",
  "jivdani-hospital",
] as const;

const AI_APP_SLUGS = [
  "caregiver-os",
  "bodytrack-os",
  "litto-dictionary",
] as const;

type ProjectTab = "case-study" | "ai-apps" | "live-project";

export default function WorkSection() {
  const [activeTab, setActiveTab] = useState<ProjectTab>("case-study");

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#ai-apps") {
        setActiveTab("ai-apps");
        const el = document.getElementById("work");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
    syncFromHash();

    const onSwitch = (e: Event) => {
      const detail = (e as CustomEvent<ProjectTab>).detail;
      if (
        detail === "live-project" ||
        detail === "case-study" ||
        detail === "ai-apps"
      ) {
        setActiveTab(detail);
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("switch-work-tab", onSwitch);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("switch-work-tab", onSwitch);
    };
  }, []);

  const caseStudies = CASE_STUDY_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  const aiApps = AI_APP_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  const activeCaseList = activeTab === "ai-apps" ? aiApps : caseStudies;
  const featuredCase = activeCaseList[0];
  const restCases = activeCaseList.slice(1);

  return (
    <section id="work" className="band">
      <div id="ai-apps" className="sr-only" aria-hidden="true" />
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        <div className="sec-head border-b border-[var(--line)] flex-wrap gap-2">
          <h2>Case Studies &amp; Live Work</h2>

          <div
            role="tablist"
            aria-label="Project categories"
            className="flex items-center gap-1 p-1 rounded-lg bg-[var(--chip)] border border-[var(--line)]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "case-study"}
              onClick={() => {
                setActiveTab("case-study");
                sfx.play("tap");
              }}
              className={`px-[11px] py-[5px] rounded-[6px] text-[12px] cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === "case-study"
                  ? "font-semibold bg-[var(--fg)] text-[var(--bg)]"
                  : "font-medium text-[var(--muted)] hover:text-[var(--fg)] bg-transparent"
              }`}
            >
              Case Studies ({caseStudies.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "ai-apps"}
              onClick={() => {
                setActiveTab("ai-apps");
                sfx.play("tap");
              }}
              className={`px-[11px] py-[5px] rounded-[6px] text-[12px] cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === "ai-apps"
                  ? "font-semibold bg-[var(--fg)] text-[var(--bg)]"
                  : "font-medium text-[var(--muted)] hover:text-[var(--fg)] bg-transparent"
              }`}
            >
              AI Apps ({aiApps.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "live-project"}
              onClick={() => {
                setActiveTab("live-project");
                sfx.play("tap");
              }}
              className={`px-[11px] py-[5px] rounded-[6px] text-[12px] cursor-pointer transition-colors whitespace-nowrap ${
                activeTab === "live-project"
                  ? "font-semibold bg-[var(--fg)] text-[var(--bg)]"
                  : "font-medium text-[var(--muted)] hover:text-[var(--fg)] bg-transparent"
              }`}
            >
              Live Websites ({LIVE_PROJECTS.length})
            </button>
          </div>
        </div>

        <div className="pad space-y-4">
          {activeTab === "live-project" ? (
            /* 9 Live Websites with explicit Role, Year & Deliverable Outcome */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {LIVE_PROJECTS.map((item) => (
                <div
                  key={item.slug}
                  className="bp-card overflow-hidden flex flex-col justify-between group"
                >
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sfx.play("open")}
                    className="relative block h-[180px] bg-[var(--canvas)] border-b border-[var(--line)] overflow-hidden"
                  >
                    <img
                      src={item.screenshot}
                      alt={`${item.name} live website preview`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </a>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="pill pill-live">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                          LIVE
                        </span>
                        <span className="pill">{item.category}</span>
                        <span className="pill tabular-nums">{item.year}</span>
                      </div>

                      <h3 className="text-[16px] font-semibold tracking-[0.005em] text-[var(--fg)] m-0">
                        {item.name}
                      </h3>

                      <p className="text-[12.5px] leading-[1.55] text-[var(--muted)] m-0">
                        {item.description}
                      </p>

                      <p className="text-[12px] leading-[1.5] text-[var(--fg)] m-0 pt-1 border-t border-[var(--line)]">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)] mr-1.5">
                          Outcome:
                        </span>
                        {item.outcome}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--line)]">
                      <span className="font-mono text-[10.5px] text-[var(--soft)]">
                        {item.role}
                      </span>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sfx.play("open")}
                        className="btn-bp no-underline !px-3 !py-1.5 !text-[11.5px]"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              {/* Featured Card (Case Study or AI Apps) */}
              {featuredCase && (
                <Link
                  href={`/work/${featuredCase.slug}`}
                  onClick={() => sfx.play("open")}
                  className="bp-card overflow-hidden grid grid-cols-1 md:grid-cols-[1.05fr_1.15fr] no-underline group"
                >
                  <div className="relative h-[210px] md:h-[260px] bg-[var(--canvas)] border-b md:border-b-0 md:border-r border-[var(--line)] overflow-hidden p-3 flex items-center justify-center">
                    {featuredCase.slug === "caregiver-os" ? (
                      <div className="relative flex items-center justify-center gap-2.5 h-full w-full">
                        <img
                          src="/case-studies/caregiver-screen-2.jpeg"
                          alt="Caregiver CareChat AI sample screen"
                          className="hidden sm:block h-[76%] w-auto object-contain rounded-lg border border-[var(--line)] opacity-75 -rotate-3 shadow-sm"
                        />
                        <img
                          src={featuredCase.coverImage}
                          alt={featuredCase.title}
                          className="h-[94%] w-auto max-w-full object-contain rounded-xl border border-[var(--line)] shadow-md z-10 group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <img
                          src="/case-studies/caregiver-screen-3.jpeg"
                          alt="Caregiver Period & Cycle sample screen"
                          className="hidden sm:block h-[76%] w-auto object-contain rounded-lg border border-[var(--line)] opacity-75 rotate-3 shadow-sm"
                        />
                      </div>
                    ) : (
                      <img
                        src={featuredCase.coverImage}
                        alt={featuredCase.title}
                        className={`w-full h-full object-cover ${
                          featuredCase.coverPosition || "object-center"
                        } rounded-md group-hover:scale-[1.03] transition-transform duration-500`}
                      />
                    )}
                  </div>

                  <div className="p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="pill font-mono">{featuredCase.index}</span>
                        <span className="pill pill-live">{featuredCase.statusLabel}</span>
                        <span className="pill">{featuredCase.category}</span>
                        <span className="pill tabular-nums">{featuredCase.year}</span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[var(--fg)] group-hover:underline m-0">
                          {featuredCase.title}
                        </h3>
                        <ArrowUpRight
                          size={15}
                          className="text-[var(--soft)] group-hover:text-[var(--fg)] shrink-0 mt-1"
                        />
                      </div>

                      <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                        {featuredCase.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
                      {featuredCase.kpis.slice(0, 2).map((k) => (
                        <span key={k.label} className="tag tabular-nums">
                          {k.kind}: {k.value} {k.label.toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              )}

              {/* Remaining Cards + Behance Archive (on Case Study tab) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {restCases.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/work/${proj.slug}`}
                    onClick={() => sfx.play("open")}
                    className="bp-card p-4 flex flex-col justify-between gap-3.5 no-underline group overflow-hidden"
                  >
                    <div className="space-y-2.5">
                      <div className="h-[155px] -mx-4 -mt-4 mb-2 bg-[var(--canvas)] border-b border-[var(--line)] overflow-hidden p-2 flex items-center justify-center">
                        <img
                          src={proj.coverImage}
                          alt={proj.title}
                          loading="lazy"
                          className={`w-full h-full object-cover ${
                            proj.coverPosition || "object-center"
                          } rounded-md group-hover:scale-[1.03] transition-transform duration-500`}
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="pill font-mono">{proj.index}</span>
                        <span className="pill pill-live">{proj.statusLabel}</span>
                        <span className="pill tabular-nums">{proj.year}</span>
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[16px] font-semibold tracking-[0.005em] text-[var(--fg)] group-hover:underline m-0">
                          {proj.title}
                        </h3>
                        <ArrowUpRight
                          size={14}
                          className="text-[var(--soft)] group-hover:text-[var(--fg)] shrink-0 mt-1"
                        />
                      </div>

                      <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                        {proj.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
                      {proj.kpis.slice(0, 2).map((k) => (
                        <span key={k.label} className="tag tabular-nums">
                          {k.kind}: {k.value} {k.label.toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </Link>
                ))}

                {/* Archive link on Case Study tab — clearly labeled Older Archive */}
                {activeTab === "case-study" && (
                  <a
                    href="https://www.behance.net/nirajkumar430"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sfx.play("open")}
                    className="bp-card p-5 flex flex-col justify-between gap-3.5 no-underline group bg-[var(--canvas)]"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5">
                        <span className="pill pill-amber">OLDER ARCHIVE</span>
                        <span className="pill">BEHANCE</span>
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[16px] font-semibold tracking-[0.005em] text-[var(--fg)] group-hover:underline m-0">
                          Older Behance Archive (External)
                        </h3>
                        <ArrowUpRight
                          size={14}
                          className="text-[var(--soft)] group-hover:text-[var(--fg)] shrink-0 mt-1"
                        />
                      </div>
                      <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                        External archive containing earlier student &amp; exploration decks on
                        Behance (being manually synced to match current work history).
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--line)]">
                      <span className="tag">Archived Uploads</span>
                      <span className="tag">Behance</span>
                    </div>
                  </a>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

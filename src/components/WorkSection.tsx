"use client";

import { useState } from "react";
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

type ProjectTab = "case-study" | "live-project";

export default function WorkSection() {
  const [activeTab, setActiveTab] = useState<ProjectTab>("case-study");

  const caseStudies = CASE_STUDY_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  const featuredCase = caseStudies[0];
  const restCases = caseStudies.slice(1);

  const featuredLive = LIVE_PROJECTS[0];
  const restLive = LIVE_PROJECTS.slice(1);

  return (
    <section id="work" className="band">
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        <div className="sec-head border-b border-[var(--line)] flex-wrap">
          <h2>Projects</h2>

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
              Case Study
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
              Live Project
            </button>
          </div>
        </div>

        <div className="pad space-y-4">
          {activeTab === "case-study" ? (
            <>
              {/* Featured Case Study Card */}
              {featuredCase && (
                <Link
                  href={`/work/${featuredCase.slug}`}
                  onClick={() => sfx.play("open")}
                  className="bp-card overflow-hidden grid grid-cols-1 md:grid-cols-[1.05fr_1.15fr] no-underline group"
                >
                  <div className="relative h-[200px] md:h-[250px] bg-[var(--canvas)] border-b md:border-b-0 md:border-r border-[var(--line)] overflow-hidden p-3 flex items-center justify-center">
                    <img
                      src={featuredCase.coverImage}
                      alt={featuredCase.cardTitle ?? featuredCase.title}
                      className="w-full h-full object-cover object-top rounded-lg group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  <div className="p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="pill pill-amber">FEATURED</span>
                        <span className="pill">{featuredCase.category}</span>
                        <span className="pill tabular-nums">{featuredCase.year}</span>
                      </div>

                      <div className="flex items-start justify-between gap-2 pt-1">
                        <h3 className="text-[18px] font-semibold tracking-[0.005em] text-[var(--fg)] m-0">
                          {featuredCase.cardTitle ?? featuredCase.title}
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
                          {k.value} {k.label.toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              )}

              {/* Remaining 3 Case Studies + Behance Archive Card */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {restCases.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/work/${proj.slug}`}
                    onClick={() => sfx.play("open")}
                    className="bp-card overflow-hidden flex flex-col justify-between no-underline group"
                  >
                    <div className="relative h-[180px] bg-[var(--canvas)] border-b border-[var(--line)] overflow-hidden">
                      <img
                        src={proj.coverImage}
                        alt={proj.cardTitle ?? proj.title}
                        loading="lazy"
                        className={`w-full h-full object-cover ${
                          proj.coverPosition ?? "object-center"
                        } group-hover:scale-[1.04] transition-transform duration-500`}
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
                            {proj.cardTitle ?? proj.title}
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

                {/* Direct Behance Portfolio Archive */}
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
                    <span className="tag">4 Full Case Studies</span>
                    <span className="tag">Figma Systems</span>
                  </div>
                </a>
              </div>
            </>
          ) : (
            <>
              {/* Featured Live Project Card (GudTree) */}
              {featuredLive && (
                <div className="bp-card overflow-hidden grid grid-cols-1 md:grid-cols-[1.05fr_1.15fr] group">
                  <a
                    href={featuredLive.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sfx.play("open")}
                    className="relative block h-[200px] md:h-[250px] bg-[var(--canvas)] border-b md:border-b-0 md:border-r border-[var(--line)] overflow-hidden"
                  >
                    <img
                      src={featuredLive.screenshot}
                      alt={`${featuredLive.name} live website preview`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </a>

                  <div className="p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="pill pill-live">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                          LIVE
                        </span>
                        <span className="pill">{featuredLive.category}</span>
                      </div>

                      <div className="pt-1">
                        <h3 className="text-[18px] font-semibold tracking-[0.005em] text-[var(--fg)] m-0">
                          {featuredLive.name}
                        </h3>
                      </div>

                      <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                        {featuredLive.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--line)]">
                      <span className="font-mono text-[10.5px] text-[var(--soft)]">
                        {featuredLive.caption}
                      </span>
                      <a
                        href={featuredLive.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sfx.play("open")}
                        className="btn-bp no-underline !px-3 !py-1.5 !text-[12px]"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Remaining 4 Live Projects Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {restLive.map((item) => (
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
                        </div>

                        <h3 className="text-[16px] font-semibold tracking-[0.005em] text-[var(--fg)] m-0">
                          {item.name}
                        </h3>

                        <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--line)]">
                        <span className="font-mono text-[10.5px] text-[var(--soft)]">
                          {item.caption}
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
            </>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/niraj";
import { sfx } from "@/lib/sound";

export default function WorkSection() {
  const featured = PROJECTS[0];
  const rest = PROJECTS.slice(1);

  return (
    <section id="work" className="band">
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        <div className="sec-head border-b border-[var(--line)]">
          <h2>UX Case Studies</h2>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
            SELECTED WORK · 2022 — 2026
          </span>
        </div>

        <div className="pad space-y-4">
          {/* Featured Full-Width Card (1.15fr 1fr split) */}
          {featured && (
            <Link
              href={`/work/${featured.slug}`}
              onClick={() => sfx.play("open")}
              className="bp-card overflow-hidden grid grid-cols-1 md:grid-cols-[1.05fr_1.15fr] no-underline group"
            >
              <div className="relative h-[200px] md:h-[250px] bg-[var(--canvas)] border-b md:border-b-0 md:border-r border-[var(--line)] overflow-hidden p-3 flex items-center justify-center">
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

          {/* Remaining Case Studies Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {rest.map((proj) => (
              <Link
                key={proj.slug}
                href={`/work/${proj.slug}`}
                onClick={() => sfx.play("open")}
                className="bp-card overflow-hidden flex flex-col justify-between no-underline group"
              >
                <div className="relative h-[180px] bg-[var(--canvas)] border-b border-[var(--line)] overflow-hidden">
                  <img
                    src={proj.coverImage}
                    alt={proj.title}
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

            {/* 4th Card: Direct Behance Portfolio Archive */}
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
          </div>
        </div>
      </div>
    </section>
  );
}

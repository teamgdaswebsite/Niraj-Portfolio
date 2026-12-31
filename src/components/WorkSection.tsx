"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_CASE_STUDIES, PROJECTS, LIVE_PROJECTS } from "@/data/niraj";
import { sfx } from "@/lib/sound";

const ARCHIVE_SLUGS = [
  "bodytrack-os",
  "litto-dictionary",
  "di-health-hospital-system",
  "hourly-rooms",
  "umeed-foundation",
  "jivdani-hospital",
] as const;

export default function WorkSection() {
  const [showArchive, setShowArchive] = useState(false);

  const archiveProjects = ARCHIVE_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));

  return (
    <>
      {/* 1. CASE STUDIES FIRST (Caregiver OS, GudTree, ApexChief) */}
      <section id="work" className="band">
        <div className="col">
          <span className="reg-dot tl" />
          <span className="reg-dot tr" />
          <span className="reg-dot bl" />
          <span className="reg-dot br" />

          <div className="sec-head border-b border-[var(--line)] flex-wrap gap-2">
            <div>
              <h2>Case Studies (3 Featured)</h2>
              <span className="font-mono text-[10.5px] text-[var(--soft)]">
                Problem · Research · Decision · Design · Result
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowArchive((v) => !v);
                sfx.play("tap");
              }}
              className="px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[11.5px] font-mono text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer transition-colors"
            >
              {showArchive ? "Hide Concept & UX Archive" : "Concept & UX Archive (6)"}
            </button>
          </div>

          <div className="pad space-y-4">
            <div className="grid grid-cols-1 gap-4">
              {FEATURED_CASE_STUDIES.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/work/${cs.slug}`}
                  onClick={() => sfx.play("open")}
                  className="bp-card overflow-hidden grid grid-cols-1 sm:grid-cols-[240px_1fr] no-underline group"
                >
                  <div className="relative h-[190px] sm:h-full bg-[var(--canvas)] border-b sm:border-b-0 sm:border-r border-[var(--line)] overflow-hidden">
                    <img
                      src={cs.coverImage}
                      alt={cs.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  <div className="p-5 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="pill">{cs.category}</span>
                        <span className="font-mono text-[11px] text-[var(--soft)]">
                          Case Study {cs.index}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-[26px] leading-[1.15] font-normal text-[var(--fg)] m-0">
                          {cs.title}
                        </h3>
                        <ArrowUpRight
                          size={16}
                          className="text-[var(--soft)] group-hover:text-[var(--fg)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                        />
                      </div>

                      <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                        {cs.problem}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {cs.tools.slice(0, 3).map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="font-mono text-[11px] text-[var(--fg)] group-hover:underline">
                        Read case study →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {showArchive && (
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {archiveProjects.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/work/${item.slug}`}
                    onClick={() => sfx.play("open")}
                    className="bp-card p-4 flex flex-col justify-between gap-2.5 no-underline group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="pill">{item.badge}</span>
                      <ArrowUpRight
                        size={14}
                        className="text-[var(--soft)] group-hover:text-[var(--fg)]"
                      />
                    </div>
                    <h4 className="text-[15px] font-semibold text-[var(--fg)] m-0">
                      {item.cardTitle || item.title}
                    </h4>
                    <p className="text-[12.5px] leading-[1.55] text-[var(--muted)] m-0 line-clamp-2">
                      {item.summary}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="spacer" />

      {/* 2. LIVE PROJECTS SECOND (exact 10-project order, Gaya Ji Pind Sewa last) */}
      <section id="live-projects" className="band">
        <div className="col">
          <span className="reg-dot tl" />
          <span className="reg-dot tr" />
          <span className="reg-dot bl" />
          <span className="reg-dot br" />

          <div className="sec-head border-b border-[var(--line)] flex-wrap">
            <h2>Live Projects</h2>
            <span className="font-mono text-[11px] text-[var(--soft)]">
              10 Live Shipped Products
            </span>
          </div>

          <div className="pad">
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
                      alt={item.name}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </a>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="pill pill-live">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                          {item.badge}
                        </span>
                        <span className="font-mono text-[10px] text-[var(--soft)]">
                          {item.category}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <h3 className="text-[15.5px] font-semibold tracking-[0.005em] text-[var(--fg)] m-0">
                          {item.name}
                        </h3>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => sfx.play("open")}
                          aria-label={`Open ${item.name}`}
                          className="text-[var(--soft)] hover:text-[var(--fg)] transition-colors shrink-0"
                        >
                          <ArrowUpRight size={14} />
                        </a>
                      </div>

                      <p className="text-[12.5px] leading-[1.55] text-[var(--muted)] m-0">
                        {item.description}
                      </p>

                      <div className="pt-1 space-y-0.5 text-[11.5px] font-mono text-[var(--soft)]">
                        <div>Role: {item.role} · {item.year}</div>
                        <div className="text-[var(--muted)] font-sans">{item.outcome}</div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] text-[var(--soft)]">
                        {item.caption}
                      </span>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => sfx.play("open")}
                        className="font-mono text-[11px] text-[var(--fg)] hover:underline no-underline"
                      >
                        Visit live →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LIVE_TOOLS } from "@/data/niraj";
import { sfx } from "@/lib/sound";

const FILTERS = ["All", "Systems", "Research", "Web"] as const;

export default function ToolsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    filter === "All"
      ? LIVE_TOOLS
      : LIVE_TOOLS.filter((t) => t.category === filter);
  const visible = showAll || filter !== "All" ? filtered : filtered.slice(0, 4);

  return (
    <section id="tools" className="band">
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        <div className="sec-head border-b border-[var(--line)] flex-wrap">
          <h2>Systems, Audits &amp; Design Proof</h2>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--chip)] border border-[var(--line)]">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setFilter(f);
                    sfx.play("tap");
                  }}
                  className={`px-[11px] py-[5px] rounded-[6px] text-[12px] cursor-pointer transition-colors ${
                    active
                      ? "font-semibold bg-[var(--fg)] text-[var(--bg)]"
                      : "font-medium text-[var(--muted)] hover:text-[var(--fg)] bg-transparent"
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pad space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {visible.map((tool) => {
              const isExternal = tool.href.startsWith("http");
              const CardTag = isExternal ? "a" : Link;
              const linkProps = isExternal
                ? {
                    href: tool.href,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }
                : { href: tool.href };

              return (
                <CardTag
                  key={tool.id}
                  {...linkProps}
                  onClick={() => sfx.play("open")}
                  className="bp-card p-4 flex flex-col justify-between gap-3 no-underline group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="pill pill-live">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                        {tool.status}
                      </span>
                      <span className="pill">{tool.tag}</span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <h3 className="text-[16px] font-semibold tracking-[0.005em] text-[var(--fg)] m-0">
                        {tool.name}
                      </h3>
                      <ArrowUpRight
                        size={14}
                        className="text-[var(--soft)] group-hover:text-[var(--fg)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                      />
                    </div>

                    <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                      {tool.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between">
                    <span className="font-mono text-[10.5px] text-[var(--soft)]">
                      {tool.metrics}
                    </span>
                  </div>
                </CardTag>
              );
            })}
          </div>

          {filter === "All" && LIVE_TOOLS.length > 4 && (
            <div className="pt-1 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setShowAll((v) => !v);
                  sfx.play("tap");
                }}
                className="btn-bp"
              >
                <span>
                  {showAll
                    ? "Show fewer items"
                    : `Show all ${LIVE_TOOLS.length} systems & audits →`}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight } from "lucide-react";
import { WRITING_POSTS } from "@/data/niraj";
import { sfx } from "@/lib/sound";

// Deterministic 52-week x 7-day product design & shipping heatmap
function buildHeatmapCells(): number[] {
  const cells: number[] = [];
  for (let w = 0; w < 52; w++) {
    for (let d = 0; d < 7; d++) {
      const seed = (w * 13 + d * 7 + (w % 5) * 3) % 19;
      if (w > 42) {
        cells.push(seed > 12 ? 4 : seed > 7 ? 3 : seed > 3 ? 2 : 1);
      } else if (seed > 14) {
        cells.push(4);
      } else if (seed > 10) {
        cells.push(3);
      } else if (seed > 5) {
        cells.push(2);
      } else if (seed > 2) {
        cells.push(1);
      } else {
        cells.push(0);
      }
    }
  }
  return cells;
}

const HEATMAP_CELLS = buildHeatmapCells();

export default function WritingActivitySection() {
  const levelColors = [
    "var(--chip)",
    "rgba(16, 185, 129, 0.28)",
    "rgba(16, 185, 129, 0.52)",
    "rgba(16, 185, 129, 0.78)",
    "var(--green)",
  ];

  return (
    <>
      <div className="spacer" />

      {/* Writing Section */}
      <section id="writing" className="band">
        <div className="col">
          <span className="reg-dot tl" />
          <span className="reg-dot tr" />
          <span className="reg-dot bl" />
          <span className="reg-dot br" />

          <div className="sec-head border-b border-[var(--line)]">
            <h2>Writing</h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
              ON LINKEDIN
            </span>
          </div>

          <div className="divide-y divide-[var(--line)]">
            {WRITING_POSTS.map((post) => (
              <a
                key={post.title}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sfx.play("open")}
                className="flex items-start justify-between gap-4 px-5 sm:px-8 py-5 hover:bg-[var(--hover)] transition-colors no-underline group"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="pill">{post.tag}</span>
                    <span className="font-mono text-[11px] text-[var(--soft)]">
                      {post.date}
                    </span>
                  </div>
                  <h3 className="text-[15.5px] font-semibold text-[var(--fg)] group-hover:underline m-0">
                    {post.title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[var(--muted)] m-0">
                    {post.subtitle}
                  </p>
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-[var(--soft)] group-hover:text-[var(--fg)] shrink-0 mt-1"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="spacer" />

      {/* Design & Shipping Activity Heatmap */}
      <section id="github" className="band">
        <div className="col">
          <span className="reg-dot tl" />
          <span className="reg-dot tr" />
          <span className="reg-dot bl" />
          <span className="reg-dot br" />

          <div className="sec-head border-b border-[var(--line)]">
            <h2>Design &amp; build activity</h2>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--soft)]">
              100+ COMPONENTS · 4 CASE STUDIES
            </span>
          </div>

          <div className="pad space-y-3">
            <div className="relative overflow-x-auto pb-2">
              <div
                className="grid grid-flow-col grid-rows-7 gap-[3px] w-max min-w-full"
                aria-label="52-week design and shipping heatmap"
              >
                {HEATMAP_CELLS.map((lvl, idx) => (
                  <span
                    key={idx}
                    className="w-[10px] h-[10px] rounded-[2px] border border-[var(--line)]/60"
                    style={{ backgroundColor: levelColors[lvl] }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11.5px] text-[var(--muted)]">
                  3.5+ yrs shipping Figma systems &amp; UI
                </span>
                <span
                  className="font-hand text-[19px] leading-none"
                  style={{ color: "var(--green)" }}
                >
                  shipping daily →
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--soft)]">
                <span>Less</span>
                {levelColors.map((c, idx) => (
                  <span
                    key={idx}
                    className="w-[10px] h-[10px] rounded-[2px] border border-[var(--line)]"
                    style={{ backgroundColor: c }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

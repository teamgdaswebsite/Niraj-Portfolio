"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface SegmentedKpiProps {
  percent: number;
  value: string;
  label: string;
  kind?: "Achieved" | "Target" | "Projected" | "Sample Data" | "Deliverable";
}

export function SegmentedKpiBar({
  percent,
  value,
  label,
  kind = "Target",
}: SegmentedKpiProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const bars = 18;
  const fade = 3;
  const clamped = Math.max(0, Math.min(100, percent));
  const activeCount = Math.round((clamped / 100) * bars);

  return (
    <div
      ref={ref}
      className="bp-card p-4 flex flex-col justify-between gap-4"
    >
      {/* Actual metric & classification FIRST — never lead with 0% */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="pill">{kind}</span>
          <span className="font-mono text-[10px] text-[var(--soft)]">
            {clamped}% scale
          </span>
        </div>
        <p className="font-serif text-[34px] leading-none text-[var(--fg)] tabular-nums m-0 pt-1">
          {value}
        </p>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.04em] text-[var(--soft)] m-0">
          {label}
        </p>
      </div>

      <div className="flex gap-[4px] h-[36px]" aria-hidden="true">
        {Array.from({ length: bars }).map((_, idx) => {
          const filled = idx < activeCount;
          const fromTip = activeCount - 1 - idx;
          const opacity =
            filled && fromTip < fade
              ? 0.35 + 0.65 * ((fromTip + 1) / (fade + 1))
              : 1;

          return (
            <div
              key={idx}
              className="flex-1 relative rounded-[3px] bg-[var(--chip)] border border-[var(--line)]/50 overflow-hidden"
            >
              {filled && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 22,
                    delay: idx * 0.04,
                  }}
                  style={{
                    opacity,
                    transformOrigin: "bottom",
                    backgroundColor: "var(--green)",
                  }}
                  className="absolute inset-0 rounded-[2px]"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface TrendChartProps {
  title: string;
  subtitle: string;
  status: "Achieved" | "Target" | "Projected" | "Sample Data";
  period: string;
  sampleSize: string;
  data: number[];
  labels: string[];
  baseline: number;
  beforeValue: string;
  afterValue: string;
  unit: string;
}

function interpolateSmooth(values: number[], count: number): number[] {
  if (values.length < 2) return Array(count).fill(values[0] ?? 0);
  return Array.from({ length: count }, (_, i) => {
    const pos = (i / (count - 1)) * (values.length - 1);
    const lo = Math.floor(pos);
    const hi = Math.min(values.length - 1, lo + 1);
    const t = pos - lo;
    const smooth = t * t * (3 - 2 * t);
    return values[lo] + (values[hi] - values[lo]) * smooth;
  });
}

export function ScrubbableTrendChart({
  title,
  subtitle,
  status,
  period,
  sampleSize,
  data,
  labels,
  baseline,
  beforeValue,
  afterValue,
  unit,
}: TrendChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const barsCount = 40;
  const series = interpolateSmooth(data, barsCount);
  const minVal = Math.min(...series, baseline);
  const maxVal = Math.max(...series);
  const floorVal = minVal - (maxVal - minVal) * 0.25;
  const norm = (v: number) =>
    Math.max(0.1, (v - floorVal) / (maxVal - floorVal || 1));

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const idx = Math.round(((e.clientX - rect.left) / rect.width) * (barsCount - 1));
    setHoverIdx(Math.max(0, Math.min(barsCount - 1, idx)));
  };

  return (
    <div ref={ref} className="bp-card p-5 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-serif text-[22px] font-normal text-[var(--fg)] m-0">
              {title}
            </h3>
            <span className="pill pill-amber">{status}</span>
          </div>
          <p className="text-[12.5px] text-[var(--muted)] m-0">{subtitle}</p>
          <p className="font-mono text-[10.5px] text-[var(--soft)] m-0">
            Period: {period} · Sample: {sampleSize} · Unit: {unit}
          </p>
        </div>
        <span className="pill">HOVER TO SCRUB</span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--soft)]">
          <span>
            Baseline: {baseline}
            {unit}
          </span>
          <span>
            Range: {Math.round(minVal)}
            {unit} – {Math.round(maxVal)}
            {unit}
          </span>
        </div>
        <div
          onPointerMove={onMove}
          onPointerLeave={() => setHoverIdx(null)}
          className="relative h-[130px] flex items-end gap-[4px] cursor-crosshair select-none pt-6"
        >
          {series.map((val, i) => {
            const h = norm(val) * 100;
            const isHovered = hoverIdx === i;
            const inRange = hoverIdx !== null && i <= hoverIdx;
            return (
              <div
                key={i}
                className="flex-1 h-full flex flex-col justify-end relative"
              >
                {isHovered && (
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded bg-[var(--fg)] text-[var(--bg)] font-mono text-[10px] whitespace-nowrap z-10">
                    {Math.round(val)}
                    {unit}
                  </div>
                )}
                <motion.div
                  initial={{ height: "0%" }}
                  animate={inView ? { height: `${h}%` } : { height: "0%" }}
                  transition={{ duration: 0.45, delay: i * 0.01 }}
                  className="w-full rounded-t-[2px] transition-colors"
                  style={{
                    backgroundColor: isHovered
                      ? "var(--amber)"
                      : inRange
                      ? "var(--green)"
                      : "var(--muted)",
                    opacity: isHovered ? 1 : inRange ? 0.9 : 0.38,
                  }}
                />
              </div>
            );
          })}
        </div>

        <div className="flex justify-between font-mono text-[10.5px] text-[var(--soft)] border-t border-[var(--line)] pt-2">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-mono text-[var(--muted)]">
        <span>
          Start ({status}): <strong className="text-[var(--fg)]">{beforeValue}</strong>
        </span>
        <span>
          End ({status}):{" "}
          <strong style={{ color: "var(--green)" }}>{afterValue}</strong>
        </span>
      </div>
    </div>
  );
}

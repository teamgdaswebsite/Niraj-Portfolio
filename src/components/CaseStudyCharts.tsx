"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface SegmentedKpiProps {
  percent: number;
  value: string;
  label: string;
}

export function SegmentedKpiBar({ percent, value, label }: SegmentedKpiProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  const bars = 20;
  const fade = 3;
  const clamped = Math.max(0, Math.min(100, percent));
  const activeCount = Math.round((clamped / 100) * bars);
  const scaleTicks = [0, 25, 50, 75, 100];

  return (
    <div
      ref={ref}
      className="w-full border-t border-[#0E0E0E] pt-5 flex flex-col gap-5"
    >
      {/* Scale + 20 Segmented Spring Bars (Exact work_detail.mjs `z`) */}
      <div className="w-full flex flex-col gap-[14px]">
        <div className="flex justify-between text-[13px] text-[#6E6E6A] tabular-nums">
          {scaleTicks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <div className="flex gap-[6px] h-[76px]">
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
                className="flex-1 relative rounded-[4px] bg-[#E2E2DE] overflow-hidden"
              >
                {filled && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 22,
                      delay: idx * 0.045,
                    }}
                    style={{
                      opacity,
                      transformOrigin: "bottom",
                    }}
                    className="absolute inset-0 bg-[#FF4D17] rounded-[4px]"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Big Metric Figure & Label */}
      <div className="flex flex-col gap-1.5">
        <p className="font-display text-[48px] min-[810px]:text-[60px] font-normal leading-none tracking-[-0.05em] text-[#0E0E0E] tabular-nums">
          {value}
        </p>
        <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#6E6E6A]">
          {label}
        </p>
      </div>
    </div>
  );
}

interface TrendChartProps {
  title: string;
  subtitle: string;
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
    const micro =
      (i === 0 || i === count - 1 ? 0 : 1) *
      Math.sin(i * 1.7) *
      0.012 *
      ((values[hi] + values[lo]) / 2);
    return values[lo] + (values[hi] - values[lo]) * smooth + micro;
  });
}

export function ScrubbableTrendChart({
  title,
  subtitle,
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

  const barsCount = 48;
  const series = interpolateSmooth(data, barsCount);
  const minVal = Math.min(...series, baseline);
  const maxVal = Math.max(...series);
  const floorVal = minVal - (maxVal - minVal) * 0.25;
  const norm = (v: number) => Math.max(0.08, (v - floorVal) / (maxVal - floorVal || 1));

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const idx = Math.round(((e.clientX - rect.left) / rect.width) * (barsCount - 1));
    setHoverIdx(Math.max(0, Math.min(barsCount - 1, idx)));
  };

  return (
    <div
      ref={ref}
      className="w-full rounded-[28px] bg-[#EBEBE8] p-6 sm:p-8 flex flex-col gap-7 text-[#0E0E0E]"
    >
      {/* Top Heading */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="font-display text-[26px] sm:text-[34px] leading-[1.05] tracking-[-0.035em] font-medium">
          <div>{title}</div>
          <div className="text-[#6E6E6A]">{subtitle}</div>
        </div>
        <span className="text-[12px] font-medium uppercase tracking-[0.02em] text-[#6E6E6A]">
          Hover to inspect
        </span>
      </div>

      {/* Scrubbable Vertical Hairline Bars (Exact work_detail.mjs `B`) */}
      <div className="flex flex-col gap-3">
        <div
          onPointerMove={onMove}
          onPointerLeave={() => setHoverIdx(null)}
          className="relative h-[180px] sm:h-[210px] flex items-end justify-between cursor-crosshair touch-pan-y pt-8"
        >
          {series.map((val, idx) => {
            const dist = hoverIdx === null ? null : Math.abs(idx - hoverIdx);
            const isExact = dist === 0;
            const opacity =
              hoverIdx === null
                ? 0.55 + 0.45 * (idx / (barsCount - 1))
                : dist !== null && dist <= 6
                  ? 1 - dist * 0.11
                  : 0.28;
            const hPct = norm(val) * 100;

            return (
              <div
                key={idx}
                className="relative flex-1 h-full flex justify-center items-end"
              >
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{
                    scaleY: inView ? 1 : 0,
                    width: isExact ? 4 : dist !== null && dist <= 2 ? 3 : 2,
                    opacity,
                    backgroundColor: isExact ? "#FF4D17" : "#0E0E0E",
                  }}
                  transition={{
                    scaleY: {
                      type: "spring",
                      stiffness: 140,
                      damping: 20,
                      delay: idx * 0.015,
                    },
                    default: { type: "spring", stiffness: 400, damping: 30 },
                  }}
                  style={{
                    height: `${hPct}%`,
                    transformOrigin: "bottom",
                  }}
                  className="rounded-[4px]"
                />

                {isExact && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    style={{ bottom: `calc(${hPct}% + 10px)` }}
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#FF4D17] text-white text-[11px] font-medium tabular-nums whitespace-nowrap shadow-md z-10"
                  >
                    {val.toFixed(1)}
                    {unit === "%" ? "%" : unit}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* X Axis Labels */}
        <div className="flex justify-between text-[12px] font-medium uppercase tracking-[0.02em] text-[#6E6E6A]">
          {labels.map((lbl) => (
            <span key={lbl}>{lbl}</span>
          ))}
        </div>
      </div>

      {/* Bottom Before / After Big Numbers */}
      <div className="pt-6 border-t border-[#0E0E0E]/14 grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-medium uppercase tracking-[0.02em] text-[#6E6E6A]">
            Before
          </span>
          <span className="font-display text-[44px] sm:text-[64px] leading-none tracking-[-0.05em] font-medium text-[#6E6E6A] tabular-nums">
            {beforeValue}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-medium uppercase tracking-[0.02em] text-[#6E6E6A]">
            After launch
          </span>
          <span className="font-display text-[44px] sm:text-[64px] leading-none tracking-[-0.05em] font-medium text-[#0E0E0E] tabular-nums">
            {afterValue}
          </span>
        </div>
      </div>
    </div>
  );
}

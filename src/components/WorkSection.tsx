"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/niraj";

const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 160,
  damping: 26,
  mass: 1,
};

const HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
  mass: 1,
};

export default function WorkSection() {
  return (
    <section
      id="work"
      className="w-full border-t border-[#0E0E0E]/14 px-5 min-[810px]:px-6 min-[1200px]:px-10 py-[72px] min-[810px]:py-[96px] min-[1200px]:py-[120px] flex flex-col items-center gap-[36px] min-[810px]:gap-[44px] min-[1200px]:gap-[56px] bg-white"
    >
      {/* Header Row: Pill + FRESH OFF THE PIXELS + (04) */}
      <div className="w-full max-w-[1280px] flex items-end justify-between gap-6">
        <div className="flex flex-col items-start gap-6">
          <div className="rounded-full border border-[#0E0E0E] px-[14px] py-[6px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
              Selected work
            </p>
          </div>
          <h2 className="font-display text-[38px] min-[810px]:text-[56px] min-[1200px]:text-[72px] font-medium uppercase leading-[0.95] tracking-[-0.05em] text-[#0E0E0E]">
            FRESH OFF THE PIXELS
          </h2>
        </div>

        <h2 className="hidden min-[810px]:block font-display text-[56px] min-[1200px]:text-[72px] font-medium uppercase leading-[0.95] tracking-[-0.05em] text-[#0E0E0E] shrink-0">
          (04)
        </h2>
      </div>

      {/* 2x2 Editorial Project Cards Grid — Powered by Niraj's Real Behance Covers */}
      <div className="w-full max-w-[1280px] grid grid-cols-1 min-[810px]:grid-cols-2 gap-y-[44px] min-[810px]:gap-y-[48px] min-[810px]:gap-x-[20px] min-[1200px]:gap-y-[64px] min-[1200px]:gap-x-[32px]">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...CARD_SPRING, delay: idx * 0.08 }}
          >
            <Link
              href={`/work/${project.slug}`}
              className="group flex flex-col items-start gap-[18px] w-full cursor-pointer"
            >
              {/* Media Box (440px desktop / 320px tablet / 260px mobile, rounded 22px) */}
              <div className="relative w-full h-[260px] min-[810px]:h-[320px] min-[1200px]:h-[440px] rounded-[22px] bg-[#DADAD6] border border-[#0E0E0E]/10 overflow-hidden p-[18px] flex flex-col justify-between">
                {/* Real Behance Cover Artwork with exact scale 1 -> 1.06 hover zoom */}
                <img
                  src={project.coverImage}
                  alt={`${project.title} — ${project.category}`}
                  loading={idx < 2 ? "eager" : "lazy"}
                  className={`absolute inset-0 z-0 w-full h-full object-cover ${
                    project.coverPosition ?? "object-center"
                  } will-change-transform group-hover:scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                />

                {/* Top Overlay Row: 01 Pill + 44px Orange Arrow Badge */}
                <div className="relative z-10 w-full flex items-center justify-between pointer-events-none">
                  <div className="rounded-full bg-[#EBEBE8]/95 backdrop-blur-xs border border-[#0E0E0E]/12 px-[14px] py-[6px] shadow-xs">
                    <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E] tabular-nums">
                      {project.index}
                    </p>
                  </div>

                  {/* Exact 44px #FF4D17 Circle -> hover #0E0E0E + rotate(45deg) */}
                  <motion.div
                    whileHover={{
                      backgroundColor: "#0E0E0E",
                      rotate: 45,
                      transition: HOVER_SPRING,
                    }}
                    className="pointer-events-auto w-[44px] h-[44px] rounded-full bg-[#FF4D17] group-hover:bg-[#0E0E0E] group-hover:rotate-45 transition-all duration-300 flex items-center justify-center shrink-0 shadow-sm"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      className="w-[18px] h-[18px]"
                      aria-hidden="true"
                    >
                      <path d="M6 18L18 6M8 6h10v10" />
                    </svg>
                  </motion.div>
                </div>
              </div>

              {/* Meta Row (border-top 1px solid #0E0E0E, pt-[14px]) */}
              <div className="w-full border-t border-[#0E0E0E] pt-[14px] flex items-start justify-between gap-4">
                <h3 className="font-display text-[24px] min-[810px]:text-[28px] min-[1200px]:text-[32px] font-medium uppercase leading-[1.05] tracking-[-0.04em] text-[#0E0E0E] group-hover:text-[#FF4D17] transition-colors">
                  {project.title}
                </h3>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E] whitespace-nowrap">
                    {project.category}
                  </p>
                  <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#6E6E6A] tabular-nums">
                    {project.year}
                  </p>
                </div>
              </div>

              {/* Summary */}
              <p className="text-[16px] font-normal leading-[1.5] tracking-[-0.01em] text-[#6E6E6A] max-w-[460px]">
                {project.summary}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

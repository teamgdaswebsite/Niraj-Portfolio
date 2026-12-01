"use client";

import { motion } from "framer-motion";
import { NIRAJ } from "@/data/niraj";

const HEADING_WORDS = ["NO", "FLUFF.", "JUST", "GOOD", "DESIGN."];

const PILL_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
  mass: 1,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="w-full border-t border-[#0E0E0E]/14 px-5 min-[810px]:px-6 min-[1200px]:px-10 py-[72px] min-[810px]:py-[96px] min-[1200px]:py-[120px] flex flex-col items-center gap-[44px] min-[810px]:gap-[56px] min-[1200px]:gap-[72px] bg-white"
    >
      {/* Top 2-Column Editorial Split */}
      <div className="w-full max-w-[1280px] flex flex-col min-[1200px]:flex-row items-start justify-start gap-7 min-[1200px]:gap-16">
        {/* Left: Badge + Word-Staggered H2 */}
        <div className="w-full min-[1200px]:flex-1 flex flex-col items-start gap-6">
          <div className="rounded-full border border-[#0E0E0E] px-[14px] py-[6px]">
            <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
              About me
            </p>
          </div>

          <h2 className="font-display text-[38px] min-[810px]:text-[56px] min-[1200px]:text-[72px] font-medium uppercase leading-[0.95] tracking-[-0.05em] text-[#0E0E0E] flex flex-wrap gap-x-[0.22em] gap-y-1">
            {HEADING_WORDS.map((word, idx) => (
              <span key={word} className="inline-block overflow-hidden">
                <motion.span
                  initial={{ opacity: 0.001, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 28,
                    delay: idx * 0.05,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>
        </div>

        {/* Right: Uppercase Bio + Interactive Orange-Hover Skill Pills */}
        <div className="w-full min-[1200px]:flex-1 flex flex-col items-start gap-7 min-[1200px]:pt-[52px]">
          <p className="text-[13px] font-medium uppercase leading-[1.45] tracking-[0.01em] text-[#0E0E0E] text-pretty">
            {NIRAJ.aboutBio}
          </p>

          <div className="w-full flex flex-wrap items-start gap-2">
            {NIRAJ.skills.map((skill) => (
              <motion.div
                key={skill}
                whileHover={{
                  backgroundColor: "#FF4D17",
                  borderColor: "#FF4D17",
                  color: "#FFFFFF",
                  y: -3,
                  transition: PILL_SPRING,
                }}
                className="rounded-full bg-[#EBEBE8] border border-[#0E0E0E]/14 px-[14px] py-[6px] text-[#0E0E0E] cursor-default select-none transition-colors"
              >
                <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3]">
                  {skill}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Compact Real Career Track Strip (Matches Swiss Aesthetic) */}
          <div className="w-full pt-3 border-t border-[#0E0E0E]/14 flex flex-col gap-2 text-[12px] uppercase tracking-[0.02em]">
            <div className="flex items-center justify-between gap-4">
              <span className="font-medium text-[#0E0E0E]">
                Senior UI/UX Designer — ICEM Infonet Pvt. Ltd.
              </span>
              <span className="text-[#6E6E6A] shrink-0 tabular-nums">
                2023 – 2026
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-medium text-[#0E0E0E]">
                UI/UX Design Intern — Acad Plaza, Bengaluru
              </span>
              <span className="text-[#6E6E6A] shrink-0 tabular-nums">
                2022
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-medium text-[#0E0E0E]">
                MCA (Jharkhand) · BCA (Marwari College, Ranchi)
              </span>
              <span className="text-[#6E6E6A] shrink-0 tabular-nums">
                2018 – 2024
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Hairline-Top Stats Grid */}
      <div className="w-full max-w-[1280px] grid grid-cols-1 min-[810px]:grid-cols-3 gap-5 min-[810px]:gap-6">
        {NIRAJ.stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              type: "spring",
              stiffness: 180,
              damping: 26,
              delay: idx * 0.08,
            }}
            className="border-t border-[#0E0E0E] pt-5 flex flex-col items-start gap-[14px]"
          >
            <p className="font-display text-[44px] min-[810px]:text-[52px] min-[1200px]:text-[64px] font-normal leading-none tracking-[-0.05em] text-[#0E0E0E] tabular-nums">
              {stat.value}
            </p>
            <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

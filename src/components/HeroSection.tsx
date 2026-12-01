"use client";

import { motion } from "framer-motion";
import { NIRAJ } from "@/data/niraj";

const WORD_SPRING = {
  type: "spring" as const,
  stiffness: 180,
  damping: 26,
  mass: 1,
};

const HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
  mass: 1,
};

function HeroWord({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}) {
  return (
    <motion.h1
      initial={{ filter: "blur(8px)", opacity: 0.001, y: 40 }}
      animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
      transition={{ ...WORD_SPRING, delay }}
      className="font-display text-[29px] min-[810px]:text-[64px] min-[1200px]:text-[106px] font-medium uppercase leading-[0.9] tracking-[-0.06em] text-[#0E0E0E] whitespace-nowrap select-none"
    >
      {text}
    </motion.h1>
  );
}

export default function HeroSection() {
  return (
    <section
      id="top"
      className="w-full flex flex-col items-center justify-start gap-[22px] min-[810px]:gap-[28px] px-5 min-[810px]:px-6 min-[1200px]:px-10 pt-10 min-[810px]:pt-14 min-[1200px]:pt-[102px] pb-8 min-[810px]:pb-10 min-[1200px]:pb-14 bg-white"
    >
      {/* Top Eyebrow */}
      <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
        {NIRAJ.eyebrow}
      </p>

      {/* Giant 2-Line Swiss Poster Lockup */}
      <div className="w-full max-w-[1280px] flex flex-col items-center justify-start gap-1">
        {/* Line 1: HEY [Spinning Orange Flower] I'M */}
        <div className="flex items-center justify-center gap-[5px] min-[810px]:gap-[10px]">
          <HeroWord text="HEY" delay={0.05} />

          {/* Exact 8-Petal #FF4D17 Starburst rotating 360deg every 9s linear */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 9,
              ease: "linear",
              repeat: Infinity,
            }}
            className="w-[24px] h-[24px] min-[810px]:w-[52px] min-[810px]:h-[52px] min-[1200px]:w-[88px] min-[1200px]:h-[88px] flex items-center justify-center shrink-0"
          >
            <svg
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-hidden="true"
            >
              <g fill="#FF4D17">
                <ellipse cx="50" cy="50" rx="13" ry="48" transform="rotate(0 50 50)" />
                <ellipse cx="50" cy="50" rx="13" ry="48" transform="rotate(45 50 50)" />
                <ellipse cx="50" cy="50" rx="13" ry="48" transform="rotate(90 50 50)" />
                <ellipse cx="50" cy="50" rx="13" ry="48" transform="rotate(135 50 50)" />
              </g>
            </svg>
          </motion.div>

          <HeroWord text="I’M" delay={0.15} />
        </div>

        {/* Line 2: A [Tilted UI/UX Oval] DESIGNER! [Diagonal Arrow] © */}
        <div className="flex items-center justify-center gap-[5px] min-[810px]:gap-[12px]">
          <HeroWord text="A" delay={0.25} />

          {/* Exact Tilted -10deg Oval Pill hovering to #FF4D17 & rotate +6deg */}
          <motion.div
            initial={{ rotate: -10, opacity: 0, scale: 0.9 }}
            animate={{ rotate: -10, opacity: 1, scale: 1 }}
            whileHover={{
              backgroundColor: "#FF4D17",
              rotate: 6,
              transition: HOVER_SPRING,
            }}
            transition={{ ...WORD_SPRING, delay: 0.25 }}
            className="rounded-full border-[2px] min-[810px]:border-[3px] min-[1200px]:border-[4px] border-[#0E0E0E] px-[9px] py-[3px] min-[810px]:px-[22px] min-[810px]:py-[6px] min-[1200px]:px-[34px] min-[1200px]:py-[10px] flex items-center justify-center cursor-default shrink-0 select-none"
          >
            <p className="font-display text-[12px] min-[810px]:text-[26px] min-[1200px]:text-[40px] font-medium leading-[1.05] tracking-[-0.04em] text-[#0E0E0E] tabular-nums">
              UI/UX
            </p>
          </motion.div>

          <HeroWord text="DESIGNER!" delay={0.35} />

          {/* Exact Diagonal Arrow SVG hovering x: +8, y: -8 */}
          <motion.div
            whileHover={{ x: 8, y: -8, transition: HOVER_SPRING }}
            className="w-[20px] h-[20px] min-[810px]:w-[44px] min-[810px]:h-[44px] min-[1200px]:w-[72px] min-[1200px]:h-[72px] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <svg
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="#0E0E0E"
              strokeWidth="7"
              className="w-full h-full"
              aria-hidden="true"
            >
              <path d="M18 82 L82 18 M30 18 H82 V70" />
            </svg>
          </motion.div>

          <HeroWord text="©" delay={0.38} />
        </div>
      </div>

      {/* Centered Editorial Manifesto */}
      <p className="w-[600px] max-w-full text-center text-[13px] font-medium uppercase leading-[1.45] tracking-[0.01em] text-[#0E0E0E] text-balance">
        {NIRAJ.heroBio}
      </p>

      {/* Dual Pill CTAs (Exact hover #FF4D17 scale 1.04, tap scale 0.97) */}
      <div className="w-full flex flex-wrap items-center justify-center gap-3 pt-2">
        <motion.a
          href="#work"
          whileHover={{
            backgroundColor: "#FF4D17",
            borderColor: "#FF4D17",
            scale: 1.04,
            transition: HOVER_SPRING,
          }}
          whileTap={{ scale: 0.97, transition: HOVER_SPRING }}
          className="inline-flex items-center gap-[10px] rounded-full bg-[#0E0E0E] border-[1.5px] border-[#0E0E0E] px-[26px] py-[15px] text-white cursor-pointer"
        >
          <span className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3]">
            View my work
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            className="w-4 h-4 shrink-0"
            aria-hidden="true"
          >
            <path d="M12 4v15M5 12l7 7 7-7" />
          </svg>
        </motion.a>

        <motion.a
          href={NIRAJ.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          download="Niraj_Kumar_Senior_Product_Designer_Resume.pdf"
          whileHover={{
            backgroundColor: "#FF4D17",
            borderColor: "#FF4D17",
            scale: 1.04,
            transition: HOVER_SPRING,
          }}
          whileTap={{ scale: 0.97, transition: HOVER_SPRING }}
          className="group inline-flex items-center gap-[10px] rounded-full bg-transparent border-[1.5px] border-[#0E0E0E] px-[26px] py-[15px] text-[#0E0E0E] hover:text-white cursor-pointer transition-colors"
        >
          <span className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3]">
            Download Resume
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-4 h-4 shrink-0"
            aria-hidden="true"
          >
            <path d="M12 3v12M6 10l6 6 6-6M4 20h16" />
          </svg>
        </motion.a>
      </div>

      {/* Bottom Hero Metadata Strip */}
      <div className="w-full max-w-[1280px] flex items-center justify-between pt-4 min-[810px]:pt-10">
        <p className="hidden min-[810px]:block text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
          {NIRAJ.heroCaption}
        </p>

        <a
          href="#work"
          className="inline-flex items-center gap-2 ml-auto min-[810px]:ml-0 link-accent cursor-pointer"
        >
          <span className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3]">
            Scroll to explore
          </span>
          {/* Exact Mirrored Bobbing Arrow (y: 0 -> 5, 0.8s, ease [0.44, 0, 0.56, 1]) */}
          <motion.span
            animate={{ y: [0, 5] }}
            transition={{
              duration: 0.8,
              ease: [0.44, 0, 0.56, 1],
              repeat: Infinity,
              repeatType: "mirror",
            }}
            className="inline-flex w-4 h-4 items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
              aria-hidden="true"
            >
              <path d="M12 3v17M5 13l7 7 7-7" />
            </svg>
          </motion.span>
        </a>
      </div>
    </section>
  );
}

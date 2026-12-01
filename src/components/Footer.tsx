"use client";

import { motion } from "framer-motion";
import { NIRAJ } from "@/data/niraj";

const HOVER_SPRING = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
  mass: 1,
};

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="w-full border-t border-[#0E0E0E]/14 px-5 min-[810px]:px-6 min-[1200px]:px-10 pt-[72px] min-[810px]:pt-[96px] min-[1200px]:pt-[120px] pb-6 min-[810px]:pb-7 min-[1200px]:pb-8 flex flex-col items-center gap-[36px] min-[810px]:gap-[44px] min-[1200px]:gap-[56px] bg-white"
    >
      {/* Say Hi Pill */}
      <div className="rounded-full border border-[#0E0E0E] px-[14px] py-[6px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
          Say hi
        </p>
      </div>

      {/* Giant 150px 2-Line Swiss Display Lockup */}
      <div className="w-full max-w-[1280px] flex flex-col items-center justify-start gap-0">
        {/* Line 1: GOT AN IDEA? + Mirrored Floating Speech Bubble */}
        <div className="flex items-center justify-center gap-3 min-[810px]:gap-[18px]">
          <h2 className="font-display text-[44px] min-[810px]:text-[96px] min-[1200px]:text-[150px] font-medium uppercase leading-[0.9] tracking-[-0.06em] text-[#0E0E0E] whitespace-nowrap">
            GOT AN IDEA?
          </h2>

          {/* Exact Speech Bubble SVG bobbing y: -6, rotate: -8deg, 1.4s mirror */}
          <motion.div
            animate={{ y: [0, -6], rotate: [0, -8] }}
            transition={{
              duration: 1.4,
              ease: [0.44, 0, 0.56, 1],
              repeat: Infinity,
              repeatType: "mirror",
            }}
            className="w-[40px] h-[40px] min-[810px]:w-[72px] min-[810px]:h-[72px] min-[1200px]:w-[104px] min-[1200px]:h-[104px] flex items-center justify-center shrink-0"
          >
            <svg
              viewBox="0 0 100 100"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-hidden="true"
            >
              <path
                d="M50 8C26 8 8 24 8 45c0 11 5 21 14 28l-4 19 20-11c4 1 8 1 12 1 24 0 42-16 42-37S74 8 50 8z"
                fill="none"
                stroke="#0E0E0E"
                strokeWidth="7"
              />
              <circle cx="32" cy="45" r="6" fill="#0E0E0E" />
              <circle cx="50" cy="45" r="6" fill="#0E0E0E" />
              <circle cx="68" cy="45" r="6" fill="#0E0E0E" />
            </svg>
          </motion.div>
        </div>

        {/* Line 2: Giant Right Arrow + LET'S TALK. */}
        <div className="flex items-center justify-center gap-3 min-[810px]:gap-[22px]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0E0E0E"
            strokeWidth="1.6"
            className="w-[36px] h-[36px] min-[810px]:w-[64px] min-[810px]:h-[64px] min-[1200px]:w-[96px] min-[1200px]:h-[96px] shrink-0"
            aria-hidden="true"
          >
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
          <h2 className="font-display text-[44px] min-[810px]:text-[96px] min-[1200px]:text-[150px] font-medium uppercase leading-[0.9] tracking-[-0.06em] text-[#0E0E0E] whitespace-nowrap">
            LET’S TALK.
          </h2>
        </div>
      </div>

      {/* Start a Project Center Pill Button */}
      <motion.a
        href={`mailto:${NIRAJ.email}`}
        whileHover={{
          backgroundColor: "#FF4D17",
          scale: 1.04,
          transition: HOVER_SPRING,
        }}
        whileTap={{ scale: 0.97, transition: HOVER_SPRING }}
        className="inline-flex items-center gap-3 rounded-full bg-[#0E0E0E] px-7 py-4 text-white cursor-pointer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          className="w-[18px] h-[18px] shrink-0"
          aria-hidden="true"
        >
          <path d="M3 12h17M13 5l7 7-7 7" />
        </svg>
        <span className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-white">
          Start a project
        </span>
      </motion.a>

      {/* 4-Column Hairline-Top Info Grid */}
      <div className="w-full max-w-[1280px] border-t border-[#0E0E0E]/14 pt-8 grid grid-cols-2 min-[1200px]:grid-cols-4 gap-6">
        {/* Col 1: Quip */}
        <div className="flex flex-col items-start gap-[10px]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0E0E0E"
            strokeWidth="2"
            className="w-[22px] h-[22px] shrink-0"
            aria-hidden="true"
          >
            <path d="M3 12h17M13 5l7 7-7 7" />
          </svg>
          <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.4] text-[#0E0E0E]">
            {NIRAJ.footerQuip}
          </p>
        </div>

        {/* Col 2: Social Tilted-Hover Pills */}
        <div className="flex flex-col items-start gap-3">
          <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
            Social
          </p>
          <div className="flex flex-wrap items-center gap-[6px]">
            {[
              { label: "IN", href: NIRAJ.linkedin, ext: true },
              { label: "BE", href: NIRAJ.behance, ext: true },
              { label: "CV", href: NIRAJ.resumeUrl, ext: true },
              { label: "EM", href: `mailto:${NIRAJ.email}`, ext: false },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.ext ? "_blank" : undefined}
                rel={item.ext ? "noopener noreferrer" : undefined}
                whileHover={{
                  backgroundColor: "#FF4D17",
                  borderColor: "#FF4D17",
                  color: "#FFFFFF",
                  rotate: -6,
                  y: -3,
                  transition: HOVER_SPRING,
                }}
                className="rounded-full border border-[#0E0E0E] px-3 py-1 text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E] cursor-pointer transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Col 3: Contacts */}
        <div className="flex flex-col items-start gap-3">
          <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
            Contacts
          </p>
          <a
            href={`mailto:${NIRAJ.email}`}
            className="link-accent text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] break-all"
          >
            {NIRAJ.email}
          </a>
          <a
            href={`tel:${NIRAJ.phone}`}
            className="link-accent text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3]"
          >
            {NIRAJ.phone}
          </a>
        </div>

        {/* Col 4: Location */}
        <div className="flex flex-col items-start gap-3">
          <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
            Location
          </p>
          <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.4] text-[#0E0E0E]">
            {NIRAJ.location}
          </p>
        </div>
      </div>

      {/* Bottom Copyright & Back to Top Bar */}
      <div className="w-full max-w-[1280px] flex flex-col min-[810px]:flex-row items-start min-[810px]:items-center justify-between gap-[10px]">
        <p className="text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] text-[#0E0E0E]">
          {NIRAJ.copyright}
        </p>
        <a
          href="#top"
          onClick={scrollToTop}
          className="link-accent text-[12px] font-medium uppercase tracking-[0.02em] leading-[1.3] cursor-pointer"
        >
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}

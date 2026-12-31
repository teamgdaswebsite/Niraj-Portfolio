"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { NIRAJ } from "@/data/niraj";
import { sfx } from "@/lib/sound";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: NIRAJ.timeZone,
            hour12: false,
          }) + " IST"
        );
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(NIRAJ.email);
      setCopied(true);
      sfx.play("tap");
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <footer className="w-full">
      <div className="spacer" />

      {/* Contact & Social Strip */}
      <section id="contact" className="band band-bottom">
        <div className="col">
          <span className="reg-dot tl" />
          <span className="reg-dot tr" />
          <span className="reg-dot bl" />
          <span className="reg-dot br" />

          <div className="sec-head border-b border-[var(--line)] flex-wrap gap-3">
            <div className="space-y-0.5">
              <h2>Contact</h2>
              <div className="font-mono text-[11px] text-[var(--soft)]">
                Bengaluru, India | Open to remote / hybrid / relocation / contract · Immediate Joiner
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${NIRAJ.email}`}
                className="font-mono text-[12.5px] text-[var(--fg)] hover:underline no-underline"
              >
                {NIRAJ.email}
              </a>
              <span className="text-[var(--soft)]">·</span>
              <a
                href={`tel:${NIRAJ.phone}`}
                className="font-mono text-[12.5px] text-[var(--fg)] hover:underline no-underline"
              >
                {NIRAJ.phone}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                title="Copy email"
                aria-label="Copy email"
                className="ibtn w-7 h-7"
              >
                {copied ? (
                  <Check size={12} style={{ color: "var(--green)" }} />
                ) : (
                  <Copy size={12} />
                )}
              </button>
              <span className="pill font-mono text-[11px]">
                [ADD: 1-page AI Product Designer resume PDF]
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 divide-x divide-y sm:divide-y-0 divide-[var(--line)] border-b border-[var(--line)]">
            {[
              { label: "Portfolio", href: "/", ext: false },
              { label: "LinkedIn", href: NIRAJ.linkedin, ext: true },
              { label: "Dribbble", href: NIRAJ.dribbble, ext: true },
              { label: "X / Twitter", href: NIRAJ.twitter, ext: true },
              { label: "Behance", href: NIRAJ.behance, ext: true },
            ].map((item) =>
              item.ext ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sfx.play("open")}
                  className="px-5 py-5 flex items-center justify-between text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} className="text-[var(--soft)]" />
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => sfx.play("open")}
                  className="px-5 py-5 flex items-center justify-between text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} className="text-[var(--soft)]" />
                </Link>
              )
            )}
          </div>

          {/* [GITHUB_PROFILE_URL] hidden until provided — do not render empty/broken GitHub icon */}

          {/* Colophon */}
          <div className="px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-mono text-[var(--soft)]">
            <span>{NIRAJ.name} — AI Product Designer</span>
            <span>{NIRAJ.copyright}</span>
            <span>
              {NIRAJ.city} · {istTime}
            </span>
          </div>
        </div>
      </section>
    </footer>
  );
}

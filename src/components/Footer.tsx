"use client";

import { useEffect, useState } from "react";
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

  const copyEmail = () => {
    navigator.clipboard?.writeText(NIRAJ.email);
    setCopied(true);
    sfx.play("copy");
    setTimeout(() => setCopied(false), 1800);
  };

  const socialLinks = [
    { label: "LinkedIn", href: NIRAJ.linkedin, icon: "↗", ext: true },
    { label: "Behance", href: NIRAJ.behance, icon: "↗", ext: true },
    { label: "Dribbble", href: NIRAJ.dribbble, icon: "↗", ext: true },
    { label: "X / Twitter", href: NIRAJ.twitter, icon: "↗", ext: true },
    { label: "Résumé", href: NIRAJ.resumeUrl, icon: "↓", ext: true },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="w-full">
      <div className="spacer" />

      {/* Contact & Verified Social Strip — Placeholder: [TESTIMONIAL_WITH_PERMISSION] & [GITHUB_PROFILE_URL] */}
      <section id="contact" className="band band-bottom">
        <div className="col">
          <span className="reg-dot tl" />
          <span className="reg-dot tr" />
          <span className="reg-dot bl" />
          <span className="reg-dot br" />

          <div className="sec-head border-b border-[var(--line)] flex-wrap">
            <h2>Contact</h2>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${NIRAJ.email}`}
                className="font-mono text-[12.5px] text-[var(--fg)] hover:underline no-underline"
              >
                {NIRAJ.email}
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
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 divide-x divide-y sm:divide-y-0 divide-[var(--line)] border-b border-[var(--line)]">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.ext ? "_blank" : undefined}
                rel={item.ext ? "noopener noreferrer" : undefined}
                onClick={() => sfx.play("open")}
                className="px-4 py-5 flex items-center justify-between text-[13px] font-medium text-[var(--fg)] hover:bg-[var(--hover)] transition-colors no-underline"
              >
                <span>{item.label}</span>
                {item.icon === "↗" ? (
                  <ArrowUpRight size={14} className="text-[var(--soft)]" />
                ) : (
                  <span className="font-mono text-[12px] text-[var(--soft)]">
                    ↓
                  </span>
                )}
              </a>
            ))}
          </div>

          {/* Colophon */}
          <div className="px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-mono text-[var(--soft)]">
            <span>Designed &amp; built by {NIRAJ.name}</span>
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

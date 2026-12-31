"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Sun, Moon, Volume2, VolumeX } from "lucide-react";
import { NIRAJ } from "@/data/niraj";
import { sfx } from "@/lib/sound";

export default function Navbar({
  onOpenPalette,
}: {
  onOpenPalette?: () => void;
}) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const cur = document.documentElement.getAttribute("data-theme");
    if (cur === "light" || cur === "dark") setTheme(cur);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("nk-theme", next);
    } catch {}
    sfx.play("theme");
  };

  const toggleSound = () => {
    const on = sfx.toggle();
    setSoundOn(on);
  };

  const openCmd = () => {
    sfx.play("open");
    if (onOpenPalette) onOpenPalette();
    else window.dispatchEvent(new CustomEvent("open-cmd-palette"));
  };

  const navItems = [
    { label: "Home", href: "/#banner", active: pathname === "/", tab: null as "live-project" | "case-study" | "ai-apps" | null },
    {
      label: "Case Studies",
      href: "/#work",
      active: pathname?.startsWith("/work"),
      tab: "case-study" as "live-project" | "case-study" | "ai-apps" | null,
    },
    { label: "AI Apps", href: "/#ai-apps", active: false, tab: "ai-apps" as "live-project" | "case-study" | "ai-apps" | null },
    { label: "Design System", href: "/design-system", active: pathname === "/design-system", tab: null as "live-project" | "case-study" | "ai-apps" | null },
    { label: "Writing", href: "/#writing", active: false, tab: null as "live-project" | "case-study" | "ai-apps" | null },
  ];

  return (
    <header
      className="sticky top-0 z-40 w-full h-[60px] border-b border-[var(--line)] backdrop-blur-[12px]"
      style={{ backgroundColor: "var(--header-bg)" }}
    >
      <div className="max-w-[760px] h-full mx-auto px-5 sm:px-8 border-l border-r border-dashed border-[var(--line)] grid grid-cols-[auto_1fr_auto] items-center gap-4">
        <Link
          href="/"
          onClick={() => sfx.play("tap")}
          className="font-serif text-[24px] leading-none tracking-[0.01em] text-[var(--fg)] no-underline hover:opacity-80 transition-opacity"
        >
          {NIRAJ.brand}
        </Link>

        <nav
          aria-label="Primary"
          className="hidden sm:flex items-center justify-center gap-5"
        >
          {navItems.map((it) => (
            <Link
              key={it.label}
              href={it.href}
              onClick={() => {
                sfx.play("tap");
                if (it.tab && pathname === "/") {
                  window.dispatchEvent(new CustomEvent("switch-work-tab", { detail: it.tab }));
                }
              }}
              className={`text-[13px] py-1 transition-colors no-underline ${
                it.active
                  ? "text-[var(--fg)] font-semibold border-b-[1.5px] border-[var(--fg)]"
                  : "text-[var(--muted)] hover:text-[var(--fg)]"
              }`}
            >
              {it.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2 ml-auto sm:ml-0">
          <button
            type="button"
            onClick={openCmd}
            title="Search (⌘K)"
            aria-label="Open command palette"
            className="ibtn"
          >
            <Search size={14} />
          </button>

          <button
            type="button"
            onClick={toggleSound}
            title={soundOn ? "Mute UI sounds" : "Enable 8-bit UI sounds"}
            aria-label="Toggle sound"
            className="ibtn"
            style={
              soundOn
                ? { borderColor: "var(--green)", color: "var(--green)" }
                : undefined
            }
          >
            {soundOn ? (
              <span className="flex items-end gap-[2px] h-3">
                <span className="w-[2px] h-full bg-[var(--green)] eq-bar" />
                <span
                  className="w-[2px] h-full bg-[var(--green)] eq-bar"
                  style={{ animationDelay: "0.2s" }}
                />
                <span
                  className="w-[2px] h-full bg-[var(--green)] eq-bar"
                  style={{ animationDelay: "0.4s" }}
                />
              </span>
            ) : (
              <Volume2 size={14} />
            )}
            <span className="sr-only">{soundOn ? <Volume2 /> : <VolumeX />}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            title="Toggle Light / Dark theme"
            aria-label="Toggle theme"
            className="ibtn"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </div>
    </header>
  );
}

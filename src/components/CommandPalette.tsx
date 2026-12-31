"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  ArrowUpRight,
  Copy,
  Sun,
  FileDown,
  Layers,
  BookOpen,
  Wrench,
  Mail,
  Activity,
} from "lucide-react";
import { LIVE_PROJECTS, LIVE_TOOLS, NIRAJ, PROJECTS, WRITING_POSTS } from "@/data/niraj";
import { sfx } from "@/lib/sound";

interface CmdItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  action: () => void;
}

export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100, visible: false });
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => {
          sfx.play(!v ? "open" : "close");
          return !v;
        });
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onCustom = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-cmd-palette", onCustom);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-cmd-palette", onCustom);
    };
  }, []);

  // Multiplayer "You" cursor on desktop fine pointers
  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    document.documentElement.classList.add("fc");
    const onMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setCursorPos((p) => ({ ...p, visible: false }));
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      document.documentElement.classList.remove("fc");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // Right-rail scrollspy
  useEffect(() => {
    const ids = ["about", "work", "writing", "tools", "contact"];
    const onScroll = () => {
      let current = "about";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items: CmdItem[] = useMemo(() => {
    const goHash = (hash: string) => {
      setOpen(false);
      sfx.play("select");
      if (window.location.pathname !== "/") {
        router.push("/" + hash);
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }
    };

    const list: CmdItem[] = [
      ...PROJECTS.map((p) => ({
        id: "proj-" + p.slug,
        group: "Case Studies",
        title: p.title,
        subtitle: `${p.category} · ${p.year}`,
        action: () => {
          setOpen(false);
          sfx.play("open");
          router.push(`/work/${p.slug}`);
        },
      })),
      ...LIVE_PROJECTS.map((lp) => ({
        id: "live-" + lp.slug,
        group: "Live Projects",
        title: lp.name,
        subtitle: lp.description,
        action: () => {
          setOpen(false);
          sfx.play("open");
          window.open(lp.url, "_blank");
        },
      })),
      ...LIVE_TOOLS.map((t) => ({
        id: "tool-" + t.id,
        group: "Systems & Builds",
        title: t.name,
        subtitle: `${t.tag} · ${t.metrics}`,
        action: () => {
          setOpen(false);
          sfx.play("open");
          if (t.href.startsWith("http")) window.open(t.href, "_blank");
          else if (t.href.startsWith("#")) goHash(t.href);
          else router.push(t.href);
        },
      })),
      ...WRITING_POSTS.map((w, i) => ({
        id: "write-" + i,
        group: "Writing",
        title: w.title,
        subtitle: w.date,
        action: () => {
          setOpen(false);
          if (w.href.startsWith("http")) window.open(w.href, "_blank");
          else router.push(w.href);
        },
      })),
      {
        id: "sec-about",
        group: "Sections",
        title: "Jump to About",
        subtitle: "Experience & credentials",
        action: () => goHash("#about"),
      },
      {
        id: "sec-work",
        group: "Sections",
        title: "Jump to Projects",
        subtitle: "Case studies & live shipped projects",
        action: () => goHash("#work"),
      },
      {
        id: "sec-contact",
        group: "Sections",
        title: "Jump to Contact",
        subtitle: NIRAJ.email,
        action: () => goHash("#contact"),
      },
      {
        id: "act-copy-email",
        group: "Actions",
        title: "Copy Email Address",
        subtitle: NIRAJ.email,
        action: () => {
          navigator.clipboard?.writeText(NIRAJ.email);
          sfx.play("copy");
          setOpen(false);
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        title: "Download Resume PDF",
        subtitle: "AI Product Designer — 1-Page CV",
        action: () => {
          setOpen(false);
          window.open(NIRAJ.resumeUrl, "_blank");
        },
      },
      {
        id: "act-design-system",
        group: "Sections",
        title: "Open Design System Proof",
        subtitle: "100+ tokens, components & 7-state matrix",
        action: () => {
          setOpen(false);
          sfx.play("open");
          router.push("/design-system");
        },
      },
      {
        id: "act-dribbble",
        group: "Links",
        title: "Dribbble Portfolio",
        subtitle: "dribbble.com/withraaj",
        action: () => {
          setOpen(false);
          sfx.play("open");
          window.open(NIRAJ.dribbble, "_blank");
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        title: "Toggle Light / Dark Mode",
        subtitle: "Switch appearance",
        action: () => {
          const cur = document.documentElement.getAttribute("data-theme");
          const next = cur === "dark" ? "light" : "dark";
          document.documentElement.setAttribute("data-theme", next);
          try {
            localStorage.setItem("nk-theme", next);
          } catch {}
          sfx.play("theme");
          setOpen(false);
        },
      },
    ];
    return list;
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const railLinks = [
    { id: "about", label: "About", icon: Layers },
    { id: "work", label: "Case Studies", icon: BookOpen },
    { id: "writing", label: "Writing", icon: FileDown },
    { id: "tools", label: "Design System", icon: Activity },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  return (
    <>
      {/* Live Multiplayer "You" Cursor */}
      {cursorPos.visible && (
        <div
          className="fixed z-[9999] pointer-events-none hidden sm:flex items-start"
          style={{
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)`,
            top: 0,
            left: 0,
          }}
        >
          <svg
            width="16"
            height="18"
            viewBox="0 0 16 18"
            fill="none"
            className="drop-shadow-sm"
          >
            <path
              d="M1 1L6.5 16L9 9.5L15 7L1 1Z"
              fill="var(--green)"
              stroke="#0a0a0a"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            className="ml-1 mt-3 px-1.5 py-[1px] rounded text-[10px] font-mono font-semibold text-white shadow-sm"
            style={{ backgroundColor: "var(--green)" }}
          >
            You
          </span>
        </div>
      )}

      {/* Right-Rail Scrollspy (Home page only — prevents collision with Case Study TOC) */}
      {pathname === "/" && (
        <nav
          id="rail"
          aria-label="Section rail"
          className="hidden xl:flex fixed top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
          style={{ left: "calc(50% + 380px + 26px)" }}
        >
          {railLinks.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => sfx.play("tap")}
                title={item.label}
                aria-label={item.label}
                className={`w-6 h-6 flex items-center justify-center rounded transition-colors no-underline ${
                  active
                    ? "text-[var(--fg)]"
                    : "text-[var(--soft)] hover:text-[var(--fg)]"
                }`}
              >
                <Icon size={14} strokeWidth={1.6} />
              </a>
            );
          })}
        </nav>
      )}

      {/* Command Palette Modal (⌘K) */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/55 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[520px] rounded-xl border border-[var(--line)] bg-[var(--card)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--line)]">
              <Search size={15} className="text-[var(--soft)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search case studies, systems, or actions..."
                className="w-full bg-transparent text-[13.5px] text-[var(--fg)] placeholder:text-[var(--soft)] outline-none"
              />
              <span className="tag">ESC</span>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="p-6 text-center text-[12.5px] text-[var(--muted)]">
                  No results for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-[var(--hover)] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-medium text-[var(--fg)] truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] font-mono text-[var(--soft)] truncate">
                        {item.group} · {item.subtitle}
                      </div>
                    </div>
                    {item.id.includes("copy") ? (
                      <Copy size={13} className="text-[var(--soft)] shrink-0" />
                    ) : item.id.includes("theme") ? (
                      <Sun size={13} className="text-[var(--soft)] shrink-0" />
                    ) : (
                      <ArrowUpRight
                        size={14}
                        className="text-[var(--soft)] shrink-0"
                      />
                    )}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

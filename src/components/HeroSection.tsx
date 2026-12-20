"use client";

import { useEffect, useRef, useState } from "react";
import {
  MousePointer2,
  Square,
  ChevronDown,
  Type,
  MessageCircle,
  Sparkles,
  Send,
  RotateCcw,
  X,
  MapPin,
  Clock,
  Circle,
  Minus,
  FileText,
} from "lucide-react";
import { NIRAJ } from "@/data/niraj";
import { sfx } from "@/lib/sound";

interface ChatMsg {
  role: "user" | "assistant";
  content: string;
  provider?: string;
}

type ToolType = "move" | "rect" | "ellipse" | "line" | "text" | "comment";

interface CanvasItem {
  id: number;
  type: "rect" | "ellipse" | "line" | "text" | "comment";
  x: number;
  y: number;
  label?: string;
}

const STARTER_CHIPS = [
  "3.5+ yrs experience?",
  "DI Health case study",
  "Design system ROI?",
  "Notice period & location?",
  "Why hire Niraj?",
];

function GeminiSparkIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C12.7 7.1 16.9 11.3 22 12C16.9 12.7 12.7 16.9 12 22C11.3 16.9 7.1 12.7 2 12C7.1 11.3 11.3 7.1 12 2Z" />
    </svg>
  );
}

function renderInlineLinks(text: string, keyPrefix: string) {
  const linkTokens = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return linkTokens.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, rawLabel, href] = linkMatch;
      const cleanLabel = rawLabel.replace(/^\*\*|\*\*$/g, "");
      const ext = href.startsWith("http");
      return (
        <a
          key={`${keyPrefix}-l-${idx}`}
          href={href}
          target={ext ? "_blank" : undefined}
          rel={ext ? "noopener noreferrer" : undefined}
          className="underline underline-offset-2 font-medium"
          style={{ color: "var(--sel)" }}
        >
          {cleanLabel}
        </a>
      );
    }
    return <span key={`${keyPrefix}-t-${idx}`}>{part}</span>;
  });
}

function renderFormattedChatText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lIdx) => {
    const cleanLine = line.replace(/^\s*[\*\-]\s+/, "• ");
    const tokens = cleanLine.split(/(\*\*.*?\*\*|\[[^\]]+\]\([^)]+\))/g);
    return (
      <span key={lIdx} className="block">
        {tokens.map((tok, tIdx) => {
          if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
            return (
              <strong key={tIdx} className="font-semibold text-[var(--fg)]">
                {renderInlineLinks(tok.slice(2, -2), `${lIdx}-${tIdx}`)}
              </strong>
            );
          }
          if (/^\[[^\]]+\]\([^)]+\)$/.test(tok)) {
            return <span key={tIdx}>{renderInlineLinks(tok, `${lIdx}-${tIdx}`)}</span>;
          }
          return <span key={tIdx}>{tok}</span>;
        })}
      </span>
    );
  });
}

function LiveIstClock() {
  const [timeStr, setTimeStr] = useState("");
  useEffect(() => {
    const update = () => {
      try {
        setTimeStr(
          new Date()
            .toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              timeZone: NIRAJ.timeZone,
              hour12: true,
            })
            .toUpperCase() + " IST"
        );
      } catch {
        setTimeStr("");
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{timeStr || "01:30:00 PM IST"}</span>;
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Canvas state
  const [activeTool, setActiveTool] = useState<ToolType>("move");
  const [shapeVariant, setShapeVariant] = useState<"rect" | "ellipse" | "line">("rect");
  const [shapeMenuOpen, setShapeMenuOpen] = useState(false);
  const [headlineText, setHeadlineText] = useState<string>(NIRAJ.eyebrow);
  const [editingHeadline, setEditingHeadline] = useState(false);
  const [canvasItems, setCanvasItems] = useState<CanvasItem[]>([]);

  // Gemini AI Recruiter Assistant drawer (opens cleanly when clicking "✦ Ask Niraj AI")
  const [aiOpen, setAiOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      content:
        "Hi! I’m Niraj AI (powered by Gemini). Ask me anything about Niraj Kumar — his 3.5+ yrs UI/UX experience, 100+ component Figma Design System, DI Health / Hourly Rooms / Umeed case studies, MCA degree, or 15-day notice period.",
      provider: "Niraj AI",
    },
  ]);

  // Rotating role title
  const [roleIdx, setRoleIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => {
      setRoleIdx((i) => (i + 1) % NIRAJ.roles.length);
    }, 2600);
    return () => clearInterval(t);
  }, []);

  // Gentle floating "Try Canvas" multiplayer cursor matching aruncrafts.design
  const [ghostPos, setGhostPos] = useState({ x: 525, y: 68 });
  useEffect(() => {
    let step = 0;
    const t = setInterval(() => {
      step++;
      setGhostPos({
        x: 520 + Math.sin(step * 0.45) * 18,
        y: 66 + Math.cos(step * 0.55) * 10,
      });
    }, 1200);
    return () => clearInterval(t);
  }, []);

  // Keyboard shortcuts V / R / O / L / T / C / Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        if (e.key === "Escape") setAiOpen(false);
        return;
      }
      const k = e.key.toLowerCase();
      if (k === "v") setActiveTool("move");
      else if (k === "r") {
        setShapeVariant("rect");
        setActiveTool("rect");
      } else if (k === "o") {
        setShapeVariant("ellipse");
        setActiveTool("ellipse");
      } else if (k === "l") {
        setShapeVariant("line");
        setActiveTool("line");
      } else if (k === "t") setActiveTool("text");
      else if (k === "c") setActiveTool("comment");
      else if (e.key === "Escape") {
        setShapeMenuOpen(false);
        setAiOpen(false);
      } else if ((e.metaKey || e.ctrlKey) && k === "z") {
        setCanvasItems((prev) => prev.slice(0, -1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (aiOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [aiOpen]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (aiOpen || activeTool === "move" || editingHeadline) return;
    if ((e.target as HTMLElement).closest("[data-dock]")) return;
    if ((e.target as HTMLElement).closest("[data-hero-headline]")) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(24, Math.min(rect.width - 96, e.clientX - rect.left));
    const y = Math.max(36, Math.min(rect.height - 76, e.clientY - rect.top));

    const id = Date.now();
    if (activeTool === "text") {
      setCanvasItems((prev) => [...prev, { id, type: "text", x, y, label: "UI Component" }]);
    } else if (activeTool === "comment") {
      setCanvasItems((prev) => [
        ...prev,
        { id, type: "comment", x, y, label: "Clean hierarchy!" },
      ]);
    } else {
      setCanvasItems((prev) => [...prev, { id, type: activeTool, x, y }]);
    }
    sfx.play("place");
  };

  const askNirajAI = async (presetText?: string) => {
    const q = (presetText ?? input).trim();
    if (!q || loading) return;

    const userMsg: ChatMsg = { role: "user", content: q };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!presetText) setInput("");
    setLoading(true);
    sfx.play("sparkle");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "Niraj is a Senior UI/UX & Product Designer (3.5+ yrs, Bengaluru, 15-day notice). Reach him at withraaj@gmail.com!",
          provider: data?.provider || "Gemini",
        },
      ]);
      sfx.play("place");
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Quick summary: Niraj Kumar is a Bengaluru-based Senior UI/UX & Product Designer (3.5+ yrs, 100+ Figma components, MCA/BCA, 15-day notice). Contact: withraaj@gmail.com or +91-9113326023.",
          provider: "Offline Summary",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "Chat cleared. Ask anything about Niraj’s UI/UX projects, Figma systems, experience, notice period, or contact details!",
        provider: "Niraj AI",
      },
    ]);
    sfx.play("tap");
  };

  return (
    <section id="banner" className="band">
      <div className="col">
        <span className="reg-dot tl" />
        <span className="reg-dot tr" />
        <span className="reg-dot bl" />
        <span className="reg-dot br" />

        {/* Interactive Dot-Grid Design Canvas — exact match to aruncrafts.design */}
        <div
          ref={canvasRef}
          onClick={handleCanvasClick}
          className={`relative w-full hero-dots border-b border-[var(--line)] overflow-hidden transition-all ${
            aiOpen ? "min-h-[380px] p-4 flex flex-col justify-between gap-3" : "h-[300px]"
          }`}
          aria-label="Interactive design canvas. Shortcuts: V move, R rectangle, L line, O ellipse, T text, C comment."
        >
          {/* Top-Left Frame Breadcrumb */}
          <div className="relative z-10 flex items-center justify-between px-4 pt-3 text-[11px] font-mono select-none">
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--soft)]">#</span>
              <span className="text-[var(--muted)]">Frame 1</span>
              <span className="text-[var(--soft)]">· portfolio / home</span>
            </div>
            {aiOpen && (
              <div className="flex items-center gap-2">
                <span className="pill pill-live">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)] animate-pulse" />
                  GEMINI LIVE
                </span>
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset chat"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer text-[10.5px]"
                >
                  <RotateCcw size={10} />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAiOpen(false);
                    sfx.play("close");
                  }}
                  title="Close AI Assistant"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer text-[10.5px]"
                >
                  <X size={11} />
                  <span>Canvas</span>
                </button>
              </div>
            )}
          </div>

          {!aiOpen ? (
            <>
              {/* Placed Canvas Objects */}
              {canvasItems.map((item) => {
                if (item.type === "rect") {
                  return (
                    <div
                      key={item.id}
                      style={{ left: item.x - 42, top: item.y - 24 }}
                      className="absolute w-[84px] h-[48px] rounded border border-[var(--sel)] bg-[var(--sel)]/10 pointer-events-none"
                    />
                  );
                }
                if (item.type === "ellipse") {
                  return (
                    <div
                      key={item.id}
                      style={{ left: item.x - 28, top: item.y - 28 }}
                      className="absolute w-[56px] h-[56px] rounded-full border border-[var(--sel)] bg-[var(--sel)]/10 pointer-events-none"
                    />
                  );
                }
                if (item.type === "line") {
                  return (
                    <div
                      key={item.id}
                      style={{ left: item.x - 45, top: item.y }}
                      className="absolute w-[90px] h-[1.5px] bg-[var(--sel)] -rotate-12 pointer-events-none"
                    />
                  );
                }
                if (item.type === "text") {
                  return (
                    <div
                      key={item.id}
                      style={{ left: item.x - 40, top: item.y - 10 }}
                      className="absolute font-mono text-[11px] px-1.5 py-0.5 border border-[var(--sel)] text-[var(--fg)] bg-[var(--card)]/80 pointer-events-none"
                    >
                      {item.label}
                    </div>
                  );
                }
                return (
                  <div
                    key={item.id}
                    style={{ left: item.x - 10, top: item.y - 22 }}
                    className="absolute flex items-center gap-1.5 px-2 py-1 rounded-full rounded-bl-none bg-[var(--card)] border border-[var(--line)] text-[10.5px] font-mono text-[var(--fg)] shadow pointer-events-none"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--ai)]" />
                    <span>{item.label}</span>
                  </div>
                );
              })}

              {/* Autonomous "Try Canvas" Warm Coral Cursor */}
              <div
                className="hidden sm:flex items-start pointer-events-none absolute transition-all duration-1000 ease-out z-10"
                style={{ left: ghostPos.x, top: ghostPos.y }}
              >
                <svg width="14" height="16" viewBox="0 0 16 18" fill="none">
                  <path
                    d="M1 1L6.5 16L9 9.5L15 7L1 1Z"
                    fill="#d97757"
                    stroke="#0a0a0a"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="ml-1 mt-2.5 px-2 py-[2px] rounded-md text-[10px] font-sans font-semibold text-white whitespace-nowrap shadow"
                  style={{ backgroundColor: "#d97757" }}
                >
                  Try Canvas
                </span>
              </div>

              {/* Centered Figma-Selected Headline Bounding Box */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                  data-hero-headline
                  onDoubleClick={() => setEditingHeadline(true)}
                  className="relative pointer-events-auto px-2.5 py-0.5 cursor-text"
                >
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ border: "1.5px solid var(--sel)" }}
                  >
                    <span className="w-[7px] h-[7px] bg-white border border-[var(--sel)] absolute -top-1 -left-1" />
                    <span className="w-[7px] h-[7px] bg-white border border-[var(--sel)] absolute -top-1 -right-1" />
                    <span className="w-[7px] h-[7px] bg-white border border-[var(--sel)] absolute -bottom-1 -left-1" />
                    <span className="w-[7px] h-[7px] bg-white border border-[var(--sel)] absolute -bottom-1 -right-1" />
                  </div>

                  {editingHeadline ? (
                    <input
                      autoFocus
                      value={headlineText}
                      onChange={(e) => setHeadlineText(e.target.value)}
                      onBlur={() => setEditingHeadline(false)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") setEditingHeadline(false);
                      }}
                      className="font-serif text-[36px] sm:text-[46px] font-normal leading-[1.1] text-[var(--fg)] bg-transparent outline-none text-center w-[320px] sm:w-[420px]"
                    />
                  ) : (
                    <div className="font-serif text-[36px] sm:text-[46px] font-normal leading-[1.1] text-[var(--fg)] select-none whitespace-nowrap">
                      {headlineText}
                    </div>
                  )}

                  {/* Bottom-Centered Blue Figma Dimension Tag */}
                  <span
                    className="absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-[2px] text-[10px] font-mono text-white rounded-[4px] whitespace-nowrap shadow-sm"
                    style={{ backgroundColor: "var(--sel)" }}
                  >
                    Text · Instrument Serif 46
                  </span>
                </div>
              </div>

              {/* Bottom Floating Figma Dock (Left) + Ask Niraj AI Trigger (Right) */}
              <div
                data-dock
                className="absolute inset-x-4 bottom-4 z-20 flex items-center justify-between gap-2"
              >
                {/* Left Figma Toolbar */}
                <div className="relative flex items-center gap-0.5 p-1 rounded-[12px] border border-[var(--line)] bg-[var(--card)]/95 backdrop-blur-md shadow-lg">
                  <button
                    type="button"
                    aria-label="Move tool"
                    title="Move (V)"
                    onClick={() => {
                      setActiveTool("move");
                      setShapeMenuOpen(false);
                      sfx.play("select");
                    }}
                    className={`w-7 h-7 rounded-[8px] flex items-center justify-center transition-colors cursor-pointer ${
                      activeTool === "move"
                        ? "bg-[var(--sel)] text-white"
                        : "text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)]"
                    }`}
                  >
                    <MousePointer2 size={13} />
                  </button>

                  <div className="flex items-center">
                    <button
                      type="button"
                      aria-label="Rectangle tool"
                      title="Shape (R / O / L)"
                      onClick={() => {
                        setActiveTool(shapeVariant);
                        setShapeMenuOpen(false);
                        sfx.play("select");
                      }}
                      className={`w-7 h-7 rounded-[8px] flex items-center justify-center transition-colors cursor-pointer ${
                        activeTool === "rect" || activeTool === "ellipse" || activeTool === "line"
                          ? "bg-[var(--sel)] text-white"
                          : "text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)]"
                      }`}
                    >
                      {shapeVariant === "ellipse" ? (
                        <Circle size={13} />
                      ) : shapeVariant === "line" ? (
                        <Minus size={13} />
                      ) : (
                        <Square size={12} />
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Shape tools"
                      onClick={() => setShapeMenuOpen((v) => !v)}
                      className="w-4 h-7 flex items-center justify-center text-[var(--soft)] hover:text-[var(--fg)] cursor-pointer"
                    >
                      <ChevronDown size={10} />
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label="Text tool"
                    title="Text (T)"
                    onClick={() => {
                      setActiveTool("text");
                      setShapeMenuOpen(false);
                      sfx.play("select");
                    }}
                    className={`w-7 h-7 rounded-[8px] flex items-center justify-center transition-colors cursor-pointer ${
                      activeTool === "text"
                        ? "bg-[var(--sel)] text-white"
                        : "text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)]"
                    }`}
                  >
                    <Type size={13} />
                  </button>

                  <button
                    type="button"
                    aria-label="Comment tool"
                    title="Comment (C)"
                    onClick={() => {
                      setActiveTool("comment");
                      setShapeMenuOpen(false);
                      sfx.play("select");
                    }}
                    className={`w-7 h-7 rounded-[8px] flex items-center justify-center transition-colors cursor-pointer ${
                      activeTool === "comment"
                        ? "bg-[var(--sel)] text-white"
                        : "text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)]"
                    }`}
                  >
                    <MessageCircle size={13} />
                  </button>

                  {canvasItems.length > 0 && (
                    <button
                      type="button"
                      aria-label="Clear canvas items"
                      title="Undo / Clear (⌘Z)"
                      onClick={() => {
                        setCanvasItems((prev) => prev.slice(0, -1));
                        sfx.play("tap");
                      }}
                      className="w-7 h-7 rounded-[8px] flex items-center justify-center text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer ml-0.5 border-l border-[var(--line)] pl-1"
                    >
                      <RotateCcw size={12} />
                    </button>
                  )}

                  {shapeMenuOpen && (
                    <div className="absolute left-8 bottom-10 rounded-lg border border-[var(--line)] bg-[var(--card)] p-1 shadow-xl flex flex-col gap-0.5 min-w-[110px]">
                      {[
                        { id: "rect" as const, label: "Rectangle", key: "R" },
                        { id: "ellipse" as const, label: "Ellipse", key: "O" },
                        { id: "line" as const, label: "Line", key: "L" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setShapeVariant(opt.id);
                            setActiveTool(opt.id);
                            setShapeMenuOpen(false);
                            sfx.play("select");
                          }}
                          className="flex items-center justify-between px-2 py-1 rounded text-[11px] font-mono text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--hover)] cursor-pointer"
                        >
                          <span>{opt.label}</span>
                          <span className="text-[10px] text-[var(--soft)]">{opt.key}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Gemini Recruiter AI Trigger Button — matches "✦ Ask AI to design" */}
                <button
                  type="button"
                  onClick={() => {
                    setAiOpen(true);
                    sfx.play("open");
                  }}
                  className="px-3.5 py-2 rounded-[12px] border border-[#d97757]/35 bg-[var(--card)]/95 backdrop-blur-md shadow-lg text-[12px] font-medium text-[#e9a68e] hover:text-[var(--fg)] hover:border-[#d97757] inline-flex items-center gap-2 cursor-pointer transition-all"
                >
                  <GeminiSparkIcon className="w-3 h-3 text-[#d97757]" />
                  <span>Ask AI about Niraj</span>
                </button>
              </div>
            </>
          ) : (
            /* Expanded Live Gemini A-Z Recruiter Chatbot Panel */
            <div className="relative z-20 rounded-xl border border-[var(--line)] bg-[var(--card)]/95 backdrop-blur-md shadow-xl overflow-hidden flex-1 flex flex-col">
              <div
                ref={scrollRef}
                className="flex-1 max-h-[220px] overflow-y-auto p-3.5 space-y-3 text-[13px] leading-[1.55]"
              >
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-xl px-3.5 py-2.5 whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-[var(--fg)] text-[var(--bg)] font-medium"
                          : "bg-[var(--bg)] border border-[var(--line)] text-[var(--fg)]"
                      }`}
                    >
                      {m.role === "assistant" && (
                        <div className="flex items-center justify-between gap-3 mb-1">
                          <span
                            className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                            style={{ color: "var(--ai)" }}
                          >
                            <GeminiSparkIcon className="w-2.5 h-2.5" />
                            <span>Niraj AI</span>
                          </span>
                          {m.provider && (
                            <span className="font-mono text-[9.5px] text-[var(--soft)]">
                              {m.provider}
                            </span>
                          )}
                        </div>
                      )}
                      {m.role === "assistant" ? (
                        <div className="space-y-0.5">{renderFormattedChatText(m.content)}</div>
                      ) : (
                        <span>{m.content}</span>
                      )}
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="rounded-xl px-3.5 py-2 bg-[var(--bg)] border border-[var(--line)] text-[12px] font-mono text-[var(--muted)] flex items-center gap-2">
                      <Sparkles size={12} className="animate-spin" style={{ color: "var(--ai)" }} />
                      <span>Niraj AI is checking portfolio &amp; metrics...</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="px-3.5 py-2 border-t border-[var(--line)] bg-[var(--bg)]/60 flex flex-wrap gap-1.5">
                {STARTER_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    disabled={loading}
                    onClick={() => askNirajAI(chip)}
                    className="tag hover:border-[var(--fg)] hover:text-[var(--fg)] cursor-pointer transition-colors disabled:opacity-50"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askNirajAI();
                }}
                className="flex items-center gap-2 p-2.5 border-t border-[var(--line)] bg-[var(--card)]"
              >
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-white"
                  style={{ backgroundColor: "var(--ai)" }}
                >
                  <GeminiSparkIcon className="w-3.5 h-3.5" />
                </span>
                <input
                  ref={inputRef}
                  id="niraj-ai-input"
                  name="niraj-ai-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about Niraj — projects, Figma systems, experience, notice period..."
                  className="flex-1 min-w-0 bg-transparent text-[13px] text-[var(--fg)] placeholder:text-[var(--soft)] outline-none px-1"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="px-3.5 py-1.5 rounded-lg text-[12px] font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45 transition-opacity shrink-0"
                  style={{ backgroundColor: "var(--ai)" }}
                >
                  <span>Ask AI</span>
                  <Send size={12} />
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Hero Profile Identity Block — with Right-Corner Resume, LinkedIn & Behance Icon Actions */}
        <div className="pad flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={NIRAJ.avatar}
              alt={NIRAJ.name}
              className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-[12px] object-cover border border-[var(--line)] shrink-0"
            />
            <div className="space-y-1">
              <h1 className="font-serif text-[36px] sm:text-[40px] font-normal leading-none tracking-[-0.01em] text-[var(--fg)] m-0">
                {NIRAJ.name}
              </h1>
              <div className="text-[13px] text-[var(--muted)] h-5 flex items-center">
                {NIRAJ.roles[roleIdx]}
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11.5px] text-[var(--soft)]">
                <MapPin size={11} className="opacity-70" />
                <span>{NIRAJ.city}</span>
                <span>·</span>
                <Clock size={11} className="opacity-70" />
                <LiveIstClock />
              </div>
            </div>
          </div>

          {/* Right Corner: Resume, LinkedIn, Behance Icons with Hover Tooltip Labels */}
          <div className="flex items-center gap-2 self-start sm:self-center">
            <a
              href={NIRAJ.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume PDF"
              title="Resume PDF"
              onClick={() => sfx.play("open")}
              className="group relative w-9 h-9 rounded-[10px] border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--fg)] hover:-translate-y-0.5 flex items-center justify-center transition-all no-underline"
            >
              <FileText size={16} />
              <span className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-[var(--fg)] text-[var(--bg)] font-mono text-[10px] font-medium shadow-md">
                Resume
              </span>
            </a>

            <a
              href={NIRAJ.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              onClick={() => sfx.play("open")}
              className="group relative w-9 h-9 rounded-[10px] border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--fg)] hover:-translate-y-0.5 flex items-center justify-center transition-all no-underline"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[15px] h-[15px]" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              <span className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-[var(--fg)] text-[var(--bg)] font-mono text-[10px] font-medium shadow-md">
                LinkedIn
              </span>
            </a>

            <a
              href={NIRAJ.behance}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behance"
              title="Behance"
              onClick={() => sfx.play("open")}
              className="group relative w-9 h-9 rounded-[10px] border border-[var(--line)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--fg)] hover:-translate-y-0.5 flex items-center justify-center transition-all no-underline"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
                <path d="M8.84 10.835h-3.8v-2.75h3.8c1.14 0 1.8.46 1.8 1.37 0 .93-.66 1.38-1.8 1.38m.22 5.08H5.04v-3.07h4.02c1.24 0 1.98.54 1.98 1.54 0 1.03-.74 1.53-1.98 1.53m2.27-4.32c.98-.54 1.48-1.45 1.48-2.61 0-2.06-1.56-3.18-4.08-3.18H2.5v12.4h6.52c2.78 0 4.54-1.31 4.54-3.6 0-1.45-.77-2.55-2.23-3.01m4.64-4.74h5.13v1.36h-5.13v-1.36m2.59 4.52c-1.43 0-2.34.86-2.55 2.13h4.98c-.14-1.29-.97-2.13-2.43-2.13m4.42 3.55h-7.01c.14 1.45 1.15 2.29 2.66 2.29 1.04 0 1.84-.41 2.26-1.15h2.01c-.62 1.81-2.12 2.86-4.3 2.86-2.92 0-4.88-1.96-4.88-4.82 0-2.85 1.94-4.83 4.8-4.83 2.97 0 4.55 2.13 4.46 5.65Z" />
              </svg>
              <span className="pointer-events-none opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-[var(--fg)] text-[var(--bg)] font-mono text-[10px] font-medium shadow-md">
                Behance
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest("a[href]");
      if (!link) return;
      const rawHref = link.getAttribute("href");
      if (!rawHref) return;
      const hash = rawHref.startsWith("#")
        ? rawHref
        : rawHref.startsWith("/#") && window.location.pathname === "/"
        ? rawHref.slice(1)
        : "";
      if (!hash || hash === "#") return;
      if (hash === "#top") {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.1 });
        return;
      }
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { offset: -68, duration: 1.1 });
      }
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}

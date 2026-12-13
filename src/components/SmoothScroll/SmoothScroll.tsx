"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/*
 * Smooth wheel scrolling on every page, mounted once in src/app/layout.tsx.
 * Mouse wheel only; touch scrolling stays native. Turned off for "reduce motion".
 * Links to a place on the same page glide there instead of jumping.
 * Strength: --motion-scroll-lerp in src/styles/tokens.css.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lerp = Number.parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--motion-scroll-lerp"),
    );
    const lenis = new Lenis({ lerp: Number.isFinite(lerp) ? lerp : undefined, autoRaf: true });

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href*='#']");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { onComplete: () => history.replaceState(history.state, "", url.hash) });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);
  return null;
}

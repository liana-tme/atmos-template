"use client";

/*
 * FitText: one line of text sized to its box's width and centred in it, whatever the word (e.g. a brand name).
 * The word takes --fit-share of the width (1 = edge to edge), and never grows past --fit-max.
 * Before the page runs in the browser it uses a close estimate (--fit-estimate × box width, up to --fit-max),
 * then measures the real word and sets the exact size; it follows the box when the window changes size.
 */
import { useEffect, useRef, type ReactNode } from "react";

export function FitText({
  as: Tag = "p",
  className = "",
  children,
}: {
  as?: "p" | "span" | "div";
  className?: string;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLElement>(null);

  useEffect(() => {
    const outer = box.current;
    const el = text.current;
    if (!outer || !el) return;
    const fit = () => {
      const probe = 100;
      el.style.fontSize = `${probe}px`;
      const width = el.scrollWidth;
      if (!width) return;
      const style = getComputedStyle(el);
      const share = Number.parseFloat(style.getPropertyValue("--fit-share")) || 1;
      const max = Number.parseFloat(style.getPropertyValue("--fit-max")) || Infinity;
      el.style.fontSize = `${Math.min(max, (outer.clientWidth / width) * probe * share)}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(outer);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className="@container w-full">
      <Tag
        ref={text as never}
        className={`mx-auto w-max whitespace-nowrap ${className}`}
        style={{ fontSize: "min(var(--fit-max, 100vw), calc(var(--fit-estimate, 0.2) * 100cqw))" }}
      >
        {children}
      </Tag>
    </div>
  );
}

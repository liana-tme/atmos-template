"use client";

/*
 * Reveal: a part that rises in (from --spacing-reveal-rise lower, fading in; --motion-reveal, --ease-soft) each time
 * it comes on screen, and goes back down out of sight when it leaves, so it plays again next time.
 * `step` delays it by step × --motion-reveal-step (for parts that follow one another).
 * Reduce motion: always shown. One shared observer for the whole page.
 */
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Reveal.module.css";

let observer: IntersectionObserver | null = null;
function watch(el: Element) {
  observer ??= new IntersectionObserver((entries) => {
    for (const e of entries) (e.target as HTMLElement).dataset.shown = e.isIntersecting ? "true" : "false";
  });
  observer.observe(el);
  return () => observer?.unobserve(el);
}

export function Reveal({
  step = 0,
  className = "",
  children,
}: {
  step?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? watch(ref.current) : undefined), []);
  return (
    <div ref={ref} className={`${styles.reveal} ${className}`} style={{ "--step": step } as React.CSSProperties}>
      {children}
    </div>
  );
}

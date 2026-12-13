"use client";

/*
 * ScrollSteps: a box whose content fades, moves, grows or turns as the page scrolls,
 * following the steps written in tokens.css under the given name (e.g. "--scroll-hero-sphere").
 * See src/lib/scroll-steps.ts. Any other look (size, position, mask) comes from className.
 * While the box is fully faded out or shrunk to nothing it carries data-hidden="true",
 * so a live effect inside can pause.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { driveByScroll } from "@/lib/scroll-steps";

export function ScrollSteps({
  steps,
  className = "",
  children,
}: {
  steps: `--scroll-${string}`;
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return driveByScroll(ref.current, steps);
  }, [steps]);
  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/* ScrollSpace: empty scroll room (--spacing-scroll-space) where the scene behind the page changes. Its id names a step. */
export function ScrollSpace({ id }: { id: string }) {
  return <div id={id} aria-hidden="true" className="h-scroll-space" />;
}

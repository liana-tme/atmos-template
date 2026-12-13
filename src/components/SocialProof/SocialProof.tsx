"use client";

/*
 * SocialProof: three small round faces, overlapping, then "Join 1,284+ people on the waitlist"
 * (S, text-secondary). The number counts up from `from` to `to` once it comes into view
 * (--motion-count, --ease-count) and is written with thousands commas.
 * One line on every screen.
 */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type SocialProofContent = {
  /** Three faces, left to right. */
  faces: { src: string; alt: string }[];
  /** Words before the number. */
  prefix: string;
  /** The number counts up from this ... */
  from: number;
  /** ... to this. */
  to: number;
  /** Words after the number (and its "+"). */
  suffix: string;
};

const withCommas = (n: number) => Math.round(n).toLocaleString("en-US");

// Reads a cubic-bezier(x1, y1, x2, y2) token and returns its easing function.
function bezier(value: string) {
  const [x1, y1, x2, y2] = (value.match(/-?[\d.]+/g) ?? ["0", "0", "1", "1"]).map(Number);
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (at(x1, x2, mid) < x) lo = mid;
      else hi = mid;
    }
    return at(y1, y2, (lo + hi) / 2);
  };
}

function CountUp({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(from);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    const css = getComputedStyle(el);
    const raw = css.getPropertyValue("--motion-count").trim();
    const duration = Number.parseFloat(raw) * (raw.endsWith("ms") ? 1 : 1000) || 0;
    const ease = bezier(css.getPropertyValue("--ease-count"));
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = duration ? Math.min(1, (now - start) / duration) : 1;
        setValue(from + (to - from) * ease(t));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [from, to]);

  return (
    <span ref={ref} className="type-count">
      {withCommas(value)}
    </span>
  );
}

export function SocialProof({ content }: { content: SocialProofContent }) {
  const [first, second, third] = content.faces;
  const face = "absolute bottom-0 size-avatar overflow-hidden rounded-full";
  return (
    <div className="flex items-center justify-center gap-proof-gap">
      <div className="relative h-avatar w-avatars shrink-0">
        {[
          { img: first, place: "left-avatar-left" },
          { img: second, place: "left-1/2 -translate-x-1/2" },
          { img: third, place: "right-avatar-right" },
        ].map(
          ({ img, place }) =>
            img && (
              <figure key={img.src} className={`${face} ${place}`}>
                <Image src={img.src} alt={img.alt} fill sizes="56px" className="object-cover" />
              </figure>
            ),
        )}
      </div>
      <p className="flex items-center gap-proof-text-gap type-s whitespace-nowrap text-text-secondary">
        <span>{content.prefix}</span>
        <span className="flex h-count items-center gap-count-gap overflow-hidden">
          <CountUp from={content.from} to={content.to} />
          <span>+</span>
        </span>
        <span>{content.suffix}</span>
      </p>
    </div>
  );
}

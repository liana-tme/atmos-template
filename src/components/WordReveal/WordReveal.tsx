"use client";

/*
 * WordReveal: a paragraph whose words turn from grey (--color-text-placeholder) to white one after another,
 * left to right, as it scrolls up the screen; each word's white copy sharpens from a soft blur (--blur-reveal)
 * as it fades in. Timing: --reveal-from / --reveal-to / --reveal-spring in tokens.css.
 *
 * Light: one number (how far the reveal has got, 0 – 1) is written to the paragraph once a frame, only
 * while it is near the screen and moving; every word works out its own colour from it in CSS.
 * Screen readers read the sentence once (the word pieces are hidden from them).
 * The last two words always share a line, so no word is ever left alone at the end.
 * Reduce motion: all words white at once.
 */
import { useEffect, useRef } from "react";
import styles from "./WordReveal.module.css";

function readNumbers(style: CSSStyleDeclaration, name: string) {
  return style.getPropertyValue(name).trim().split(/\s+/).map(Number);
}

export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    const style = getComputedStyle(el);
    const [from = 0.9] = readNumbers(style, "--reveal-from");
    const [to = 0.25] = readNumbers(style, "--reveal-to");
    const [k = 200, c = 20] = readNumbers(style, "--reveal-spring");

    let value = 0;
    let speed = 0;
    let frame = 0;
    let last = 0;

    const goal = () => {
      const screen = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      return Math.min(1, Math.max(0, (from * screen - top) / ((from - to) * screen)));
    };

    const tick = (time: number) => {
      frame = 0;
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 1 / 60;
      last = time;
      const target = goal();
      const steps = Math.ceil(dt / (1 / 240));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        speed += (-k * (value - target) - c * speed) * h;
        value += speed * h;
      }
      if (Math.abs(value - target) < 0.001 && Math.abs(speed) < 0.001) {
        value = target;
        speed = 0;
        last = 0;
      } else frame = requestAnimationFrame(tick);
      el.style.setProperty("--p", value.toFixed(4));
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Start where the page already is (e.g. after a reload halfway down), with no catch-up.
    value = goal();
    el.style.setProperty("--p", value.toFixed(4));

    // Listen to scrolling only while the paragraph is near the screen.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) addEventListener("scroll", wake, { passive: true });
        else removeEventListener("scroll", wake);
        wake();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      removeEventListener("scroll", wake);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const piece = (word: string, i: number) => (
    <span key={`${word}-${i}`} aria-hidden="true" className={styles.word} style={{ "--i": i } as React.CSSProperties}>
      {word}
      <span className={styles.lit}>{word}</span>
    </span>
  );

  return (
    <p ref={ref} className={`${styles.reveal} ${className}`} style={{ "--n": words.length } as React.CSSProperties}>
      <span className="sr-only">{text}</span>
      {words.slice(0, -2).map((word, i) => piece(word, i))}
      <span className="whitespace-nowrap">{words.slice(-2).map((word, i) => piece(word, words.length - 2 + i))}</span>
    </p>
  );
}

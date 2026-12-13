"use client";

/*
 * WordWall: a block of monospaced lines (type-wall) in which words surface out of random characters.
 * Lines fill in one after another from the top: each scrambles through random characters for --motion-wall-line,
 * then settles — the words in accent, everything else blank. The words hold (--motion-wall-hold), the lines clear
 * the same way, the wall rests (--motion-wall-rest) and starts again with the words in new places.
 *  - As many lines and columns as fit its box (it fills its parent); words sit in the middle band of lines.
 *  - Runs only while on screen with the tab open, redrawing --motion-wall-fps times a second, and only the lines
 *    that change. Before it runs, off screen and with reduce motion: the words, still.
 * Hidden from screen readers (a picture).
 */
import { useEffect, useRef } from "react";
import { readTime, useLive } from "@/lib/live";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

type Layout = {
  cols: number;
  /** Per line: the settled text (spaces where blank) and which columns are word letters. */
  lines: { text: string; word: boolean[] }[];
  /** Per line and column: when (0–1 of the line's time) the character settles. */
  settle: number[][];
};

function place(words: string[], rows: number, cols: number): Layout {
  const lines = Array.from({ length: rows }, () => ({ text: Array(cols).fill(" "), word: Array(cols).fill(false) }));
  const first = Math.floor(rows * 0.2);
  const last = Math.max(first, Math.ceil(rows * 0.8) - 1);
  for (const w of [...words].sort(() => Math.random() - 0.5)) {
    if (w.length > cols) continue;
    for (let tries = 0; tries < 30; tries++) {
      const r = first + Math.floor(Math.random() * (last - first + 1));
      const c = Math.floor(Math.random() * (cols - w.length + 1));
      const free = lines[r].word.slice(Math.max(0, c - 2), c + w.length + 2).every((x) => !x);
      if (!free) continue;
      for (let i = 0; i < w.length; i++) {
        lines[r].text[c + i] = w[i];
        lines[r].word[c + i] = true;
      }
      break;
    }
  }
  return {
    cols,
    lines: lines.map((l) => ({ text: l.text.join(""), word: l.word })),
    settle: lines.map(() => Array.from({ length: cols }, () => 0.15 + Math.random() * 0.85)),
  };
}

/** Writes one line: plain characters as text, word letters in accent spans. */
function paint(row: HTMLElement, chars: string[], accent: boolean[]) {
  const parts: Node[] = [];
  let run = "";
  let runAccent = false;
  const flush = () => {
    if (!run) return;
    if (runAccent) {
      const s = document.createElement("span");
      s.className = "text-accent";
      s.textContent = run;
      parts.push(s);
    } else parts.push(document.createTextNode(run));
    run = "";
  };
  chars.forEach((ch, i) => {
    if (accent[i] !== runAccent) flush();
    runAccent = accent[i];
    run += ch;
  });
  flush();
  row.replaceChildren(...parts);
}

export function WordWall({ words, className = "" }: { words: string[]; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const live = useLive(box);

  useEffect(() => {
    const el = box.current;
    if (!el) return;

    let layout: Layout | null = null;
    let rows: HTMLDivElement[] = [];

    const build = () => {
      const style = getComputedStyle(el);
      const probe = document.createElement("span");
      probe.textContent = "0".repeat(20);
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      el.append(probe);
      const charW = probe.getBoundingClientRect().width / 20;
      const lineH = probe.getBoundingClientRect().height;
      probe.remove();
      const gap = Number.parseFloat(style.rowGap) || 0;
      const w = el.clientWidth - Number.parseFloat(style.paddingLeft) - Number.parseFloat(style.paddingRight);
      const h = el.clientHeight - Number.parseFloat(style.paddingTop) - Number.parseFloat(style.paddingBottom);
      const cols = Math.max(1, Math.floor(w / charW));
      const count = Math.max(1, Math.floor((h + gap) / (lineH + gap)));
      layout = place(words, count, cols);
      rows = Array.from({ length: count }, () => {
        const r = document.createElement("div");
        r.className = "whitespace-pre";
        return r;
      });
      el.replaceChildren(...rows);
    };

    const still = () => {
      if (!layout) return;
      layout.lines.forEach((l, i) => paint(rows[i], [...l.text], l.word));
    };

    build();
    still();
    if (!live) {
      const ro = new ResizeObserver(() => {
        build();
        still();
      });
      ro.observe(el);
      return () => ro.disconnect();
    }

    const line = readTime(el, "--motion-wall-line");
    const step = readTime(el, "--motion-wall-step");
    const hold = readTime(el, "--motion-wall-hold");
    const rest = readTime(el, "--motion-wall-rest");
    const fps = Number.parseFloat(getComputedStyle(el).getPropertyValue("--motion-wall-fps")) || 20;

    let frame = 0;
    let start = performance.now();
    let lastDraw = 0;
    const state: string[] = [];

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - lastDraw < 1000 / fps || !layout) return;
      lastDraw = now;
      const n = layout.lines.length;
      const sweep = (n - 1) * step + line;
      const cycle = sweep + hold + sweep + rest;
      let t = now - start;
      if (t >= cycle) {
        start = now;
        t = 0;
        layout = place(words, n, layout.cols);
      }
      const out = t >= sweep + hold;
      const base = out ? sweep + hold : 0;
      layout.lines.forEach((l, i) => {
        const p = (t - base - i * step) / line;
        const settle = layout!.settle[i];
        // Settled states are drawn once; scrambling ones every frame.
        if (t >= sweep + hold + sweep) {
          if (state[i] !== "blank") paint(rows[i], Array(layout!.cols).fill(" "), []);
          state[i] = "blank";
          return;
        }
        if (p <= 0) {
          const s = out ? "full" : "blank";
          if (state[i] !== s) paint(rows[i], out ? [...l.text] : Array(layout!.cols).fill(" "), out ? l.word : []);
          state[i] = s;
          return;
        }
        if (p >= 1) {
          const s = out ? "blank" : "full";
          if (state[i] !== s) paint(rows[i], out ? Array(layout!.cols).fill(" ") : [...l.text], out ? [] : l.word);
          state[i] = s;
          return;
        }
        state[i] = "scramble";
        const chars: string[] = [];
        const accent: boolean[] = [];
        for (let c = 0; c < layout!.cols; c++) {
          const done = p >= settle[c];
          if (out) {
            chars.push(done ? " " : randomChar());
            accent.push(false);
          } else {
            chars.push(done ? l.text[c] : randomChar());
            accent.push(done && l.word[c]);
          }
        }
        paint(rows[i], chars, accent);
      });
    };

    // Start from an empty wall.
    rows.forEach((r) => r.replaceChildren());
    rows.forEach((_, i) => (state[i] = "blank"));
    frame = requestAnimationFrame(tick);
    const ro = new ResizeObserver(() => {
      build();
      rows.forEach((r) => r.replaceChildren());
      state.length = 0;
      start = performance.now();
    });
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [live, words]);

  return (
    <div
      ref={box}
      aria-hidden="true"
      className={`type-wall flex flex-col gap-caps-wall-rows overflow-hidden p-caps-wall-pad ${className}`}
    />
  );
}

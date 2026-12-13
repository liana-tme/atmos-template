"use client";

/*
 * Live loops in the app pictures: they run only while the picture is on screen, the tab is open and the visitor
 * has not asked for less motion.
 *  - useLive(ref): true while the element is on screen and motion is allowed (one shared observer).
 *  - useLoop(live, durationVar, ref): a counter that goes up every `durationVar` (a time in tokens.css) while live.
 *  - readTime(el, name): a time token in milliseconds ("2.4s" → 2400).
 */
import { useEffect, useState, type RefObject } from "react";

const listeners = new Map<Element, (on: boolean) => void>();
let observer: IntersectionObserver | null = null;

function watch(el: Element, cb: (on: boolean) => void) {
  observer ??= new IntersectionObserver((entries) => {
    for (const e of entries) listeners.get(e.target)?.(e.isIntersecting);
  });
  listeners.set(el, cb);
  observer.observe(el);
  return () => {
    listeners.delete(el);
    observer?.unobserve(el);
  };
}

export function readTime(el: Element, name: string, fallback = 1000) {
  const raw = getComputedStyle(el).getPropertyValue(name).trim();
  const n = Number.parseFloat(raw);
  if (!Number.isFinite(n)) return fallback;
  return raw.endsWith("ms") ? n : n * 1000;
}

export function useLive(ref: RefObject<Element | null>) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return watch(el, setLive);
  }, [ref]);
  return live;
}

export function useLoop(live: boolean, durationVar: string, ref: RefObject<Element | null>) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!live || !el) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setCount((c) => c + 1);
    }, readTime(el, durationVar));
    return () => window.clearInterval(id);
  }, [live, durationVar, ref]);
  return count;
}

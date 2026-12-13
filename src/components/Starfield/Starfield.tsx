"use client";

/*
 * Starfield: tiny stars in the deep accent blue that twinkle and drift slowly.
 *  - One canvas the size of its box (at most 1.5× pixels: the stars are tiny and soft, so more is wasted work).
 *  - Number of stars follows the box's area (--stars-density), so a phone draws far fewer than a desktop.
 *  - It only draws while on screen and the tab is open. Reduce motion: one still frame.
 * Numbers: --stars-* in tokens.css. The colour is --color-accent-secondary.
 */
import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; phase: number; speed: number; vx: number; vy: number };

function readNumber(style: CSSStyleDeclaration, name: string, fallback: number) {
  const n = Number.parseFloat(style.getPropertyValue(name));
  return Number.isFinite(n) ? n : fallback;
}

export function Starfield({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const style = getComputedStyle(canvas);
    const density = readNumber(style, "--stars-density", 0.0003);
    const sizeMin = readNumber(style, "--stars-size-min", 0.5);
    const sizeMax = readNumber(style, "--stars-size-max", 1.5);
    const twinkle = readNumber(style, "--stars-twinkle", 0.3);
    const drift = readNumber(style, "--stars-drift", 0.3);
    const color = style.getPropertyValue("--color-accent-secondary").trim();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let ratio = 1;
    let stars: Star[] = [];

    const makeStar = (): Star => {
      const a = Math.random() * Math.PI * 2;
      const v = drift * (0.3 + Math.random() * 0.7) * 10; // pixels a second
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: sizeMin + Math.random() * (sizeMax - sizeMin),
        phase: Math.random() * Math.PI * 2,
        speed: twinkle * (0.5 + Math.random()) * 4,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
      };
    };

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      const count = Math.round(width * height * density);
      while (stars.length < count) stars.push(makeStar());
      stars = stars.slice(0, count);
      for (const s of stars) {
        s.x %= width;
        s.y %= height;
      }
      draw(0, 0);
    };

    function draw(time: number, dt: number) {
      if (!ctx || !width) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (const s of stars) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.x < 0) s.x += width;
        else if (s.x > width) s.x -= width;
        if (s.y < 0) s.y += height;
        else if (s.y > height) s.y -= height;
        ctx.globalAlpha = 0.15 + 0.85 * (0.5 + 0.5 * Math.sin(s.phase + (time / 1000) * s.speed));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    let frame = 0;
    let last = 0;
    let onScreen = true;
    function loop(time: number) {
      frame = 0;
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
      last = time;
      draw(time, dt);
      if (onScreen) frame = requestAnimationFrame(loop);
      else last = 0;
    }
    const wake = () => {
      if (!still && onScreen && !frame) frame = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      wake();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    wake();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`block size-full ${className}`} />;
}

"use client";

/*
 * ParticleSphere: a sphere of small glowing points in the accent colour, slowly turning.
 *  - The points sit evenly over the sphere; points on the far side are smaller and dimmer, so it reads as 3D.
 *  - The pointer pushes nearby points away (they drift back when it leaves); a click pushes harder.
 *    Phones and touch screens: no pointer effect (--sphere-cursor).
 *  - Light on the computer: drawn on one small canvas the size of the sphere (sharp on high-density screens,
 *    at most 2× pixels). It only draws while it is on screen, visible (not faded out by the scroll steps)
 *    and the tab is open.
 *  - Reduce motion: one still frame, no turning, no pointer effect.
 * Size comes from the box it sits in (a square). Numbers: --sphere-* in tokens.css.
 */
import { useEffect, useRef } from "react";

type Point = { x: number; y: number; z: number; ox: number; oy: number };

function readNumber(style: CSSStyleDeclaration, name: string, fallback: number) {
  const n = Number.parseFloat(style.getPropertyValue(name));
  return Number.isFinite(n) ? n : fallback;
}

export function ParticleSphere({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const style = getComputedStyle(canvas);
    const count = Math.round(readNumber(style, "--sphere-points", 500));
    const pointSize = readNumber(style, "--sphere-point-size", 1.6);
    const turnSpeed = readNumber(style, "--sphere-turn", 0.12);
    const pushRadius = readNumber(style, "--sphere-push-radius", 150);
    const pushStrength = readNumber(style, "--sphere-push", 1);
    const clickForce = readNumber(style, "--sphere-click", 5);
    const color = style.getPropertyValue("--color-accent").trim();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cursorQuery = () => !still && readNumber(getComputedStyle(canvas), "--sphere-cursor", 1) > 0;
    let cursor = cursorQuery();

    // Points spread evenly over a sphere (golden-angle spiral).
    const points: Point[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = golden * i;
      points.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r, ox: 0, oy: 0 });
    }

    let size = 0;
    let ratio = 1;
    const resize = () => {
      size = canvas.offsetWidth;
      ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(size * ratio);
      canvas.height = Math.round(size * ratio);
      cursor = cursorQuery();
      draw(0);
    };

    // Pointer, in the canvas's own pixels (the canvas may be scaled by the scroll steps).
    let pointer: { x: number; y: number } | null = null;
    let boost = 1;
    const toLocal = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      if (!box.width) return null;
      return { x: ((e.clientX - box.left) / box.width) * size, y: ((e.clientY - box.top) / box.height) * size };
    };
    const onMove = (e: PointerEvent) => {
      if (!cursor) return;
      pointer = toLocal(e);
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (!cursor) return;
      pointer = toLocal(e);
      boost = clickForce;
      wake();
    };

    let angle = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let onScreen = true;

    function draw(dt: number) {
      if (!ctx || !size) return;
      angle -= turnSpeed * dt;
      boost += (1 - boost) * Math.min(1, dt * 3);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const radius = size * 0.49;
      const centre = size / 2;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = color;
      let settling = false;
      for (const p of points) {
        const x = p.x * cos - p.z * sin;
        const z = p.x * sin + p.z * cos;
        const depth = (z + 1) / 2; // 0 far … 1 near
        let sx = centre + x * radius;
        let sy = centre - p.y * radius;
        // Push away from the pointer, ease back otherwise.
        let tx = 0;
        let ty = 0;
        if (pointer) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < pushRadius && d > 0.001) {
            const f = (1 - d / pushRadius) * pushStrength * boost * pushRadius * 0.25;
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }
        const k = Math.min(1, dt * 8);
        p.ox += (tx - p.ox) * k;
        p.oy += (ty - p.oy) * k;
        if (Math.abs(p.ox) > 0.05 || Math.abs(p.oy) > 0.05) settling = true;
        sx += p.ox;
        sy += p.oy;
        const s = pointSize * (0.55 + 0.45 * depth);
        ctx.globalAlpha = 0.4 + 0.6 * depth;
        ctx.beginPath();
        ctx.arc(sx, sy, s / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      return settling;
    }

    function loop(time: number) {
      frame = 0;
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
      last = time;
      draw(dt);
      if (!still && visible && onScreen) frame = requestAnimationFrame(loop);
      else last = 0;
    }

    function wake() {
      if (!frame && visible && onScreen && (!still || pointer)) frame = requestAnimationFrame(loop);
    }

    // Pause when off screen, or when the scroll steps have faded / shrunk it away.
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      wake();
    });
    io.observe(canvas);
    const holder = canvas.closest<HTMLElement>("[data-hidden]") ?? canvas.parentElement?.closest<HTMLElement>(".will-change-transform");
    const checkHidden = () => {
      visible = holder?.dataset.hidden !== "true";
      wake();
    };
    const mo = holder ? new MutationObserver(checkHidden) : null;
    if (holder) mo?.observe(holder, { attributes: true, attributeFilter: ["data-hidden"] });
    checkHidden();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    wake();

    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      mo?.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`block aspect-square w-full ${className}`} />;
}

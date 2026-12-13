"use client";

/*
 * Globe: a slowly turning planet drawn on one 2D canvas the size of its box.
 *  - Land is dots (--color-accent, brighter towards the middle), coastlines thin lines (--color-accent),
 *    a meridian and a parallel every --globe-grid degrees (--color-accent-40), the sea a dark disc
 *    (--color-globe-ocean). Markers (latitude, longitude) glow in the accent colour.
 *  - The map (world.ts) loads only when the globe comes near the screen.
 *  - It only turns while on screen and the tab is open. Reduce motion: one still globe.
 *  - Phones (narrow boxes) draw --globe-phone-dots of the land dots.
 * Numbers: --globe-* in tokens.css.
 */
import { useEffect, useRef } from "react";
import styles from "./Globe.module.css";

export type GlobeMarker = { lat: number; lng: number };

const RAD = Math.PI / 180;

function readNumber(style: CSSStyleDeclaration, name: string, fallback: number) {
  const n = Number.parseFloat(style.getPropertyValue(name));
  return Number.isFinite(n) ? n : fallback;
}

/* A point on the unit sphere: x towards longitude 0, y towards 90° east, z to the north pole. */
function toVector(lat: number, lng: number): [number, number, number] {
  const c = Math.cos(lat * RAD);
  return [c * Math.cos(lng * RAD), c * Math.sin(lng * RAD), Math.sin(lat * RAD)];
}

export function Globe({ markers = [], label, className = "" }: { markers?: GlobeMarker[]; label: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const style = getComputedStyle(canvas);
    const tilt = readNumber(style, "--globe-lat", 22) * RAD;
    const startLon = readNumber(style, "--globe-lon", 20);
    const speed = readNumber(style, "--globe-speed", 9);
    const scale = readNumber(style, "--globe-scale", 0.95);
    const gridStep = readNumber(style, "--globe-grid", 15);
    const dotSize = readNumber(style, "--globe-dot", 1.1);
    const lineWidth = readNumber(style, "--globe-line", 0.5);
    const markerSize = readNumber(style, "--globe-marker", 13);
    const phoneDots = readNumber(style, "--globe-phone-dots", 0.5);
    const accent = style.getPropertyValue("--color-accent").trim();
    const grid = style.getPropertyValue("--color-accent-40").trim();
    const ocean = style.getPropertyValue("--color-globe-ocean").trim();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sinT = Math.sin(tilt);
    const cosT = Math.cos(tilt);

    let width = 0;
    let height = 0;
    let ratio = 1;
    let lon = startLon;
    let dots: Float32Array | null = null; // x, y, z per land dot
    let dotCount = 0;
    let lines: Float32Array[] = []; // x, y, z per point, per coastline
    const graticule: Float32Array[] = [];
    const pins = markers.map((m) => toVector(m.lat, m.lng));

    const ring = (points: [number, number][]) => {
      const out = new Float32Array(points.length * 3);
      points.forEach(([lng, lat], i) => out.set(toVector(lat, lng), i * 3));
      return out;
    };
    for (let lng = -180; lng < 180; lng += gridStep) {
      const pts: [number, number][] = [];
      for (let lat = -90; lat <= 90; lat += 3) pts.push([lng, lat]);
      graticule.push(ring(pts));
    }
    for (let lat = -90 + gridStep; lat < 90; lat += gridStep) {
      const pts: [number, number][] = [];
      for (let lng = -180; lng <= 180; lng += 3) pts.push([lng, lat]);
      graticule.push(ring(pts));
    }

    /* Turn a sphere point to the screen: returns depth (> 0 faces the viewer); writes x, y into p. */
    let cosL = 1;
    let sinL = 0;
    const p = [0, 0];
    const project = (x: number, y: number, z: number, cx: number, cy: number, r: number) => {
      const a = x * cosL + y * sinL; // towards the viewer before the tilt
      const b = y * cosL - x * sinL; // to the right
      const depth = a * cosT + z * sinT;
      p[0] = cx + r * b;
      p[1] = cy - r * (z * cosT - a * sinT);
      return depth;
    };

    const strokeRings = (rings: Float32Array[], cx: number, cy: number, r: number) => {
      ctx.beginPath();
      for (const pts of rings) {
        let down = false;
        for (let i = 0; i < pts.length; i += 3) {
          const d = project(pts[i], pts[i + 1], pts[i + 2], cx, cy, r);
          if (d < 0) {
            down = false;
            continue;
          }
          if (down) ctx.lineTo(p[0], p[1]);
          else ctx.moveTo(p[0], p[1]);
          down = true;
        }
      }
      ctx.stroke();
    };

    function draw() {
      if (!ctx || !width) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const r = (Math.min(width, height) / 2) * scale;
      cosL = Math.cos(lon * RAD);
      sinL = Math.sin(lon * RAD);

      ctx.fillStyle = ocean;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = grid;
      strokeRings(graticule, cx, cy, r);

      if (dots) {
        ctx.fillStyle = accent;
        const half = dotSize / 2;
        for (let i = 0; i < dotCount; i++) {
          const d = project(dots[i * 3], dots[i * 3 + 1], dots[i * 3 + 2], cx, cy, r);
          if (d <= 0) continue;
          ctx.globalAlpha = 0.35 + 0.65 * d;
          ctx.fillRect(p[0] - half, p[1] - half, dotSize, dotSize);
        }
        ctx.globalAlpha = 0.7;
        ctx.strokeStyle = accent;
        strokeRings(lines, cx, cy, r);
        ctx.globalAlpha = 1;
      }

      for (const [x, y, z] of pins) {
        const d = project(x, y, z, cx, cy, r);
        if (d <= 0) continue;
        const glow = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], markerSize);
        glow.addColorStop(0, accent);
        glow.addColorStop(1, "transparent");
        ctx.globalAlpha = 0.5 * d;
        ctx.fillStyle = glow;
        ctx.fillRect(p[0] - markerSize, p[1] - markerSize, markerSize * 2, markerSize * 2);
        ctx.globalAlpha = d;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(p[0], p[1], dotSize * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    const resize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      if (dots) dotCount = dots.length / 3;
      if (dots && matchMedia("(width < 810px)").matches) dotCount = Math.floor(dotCount * phoneDots);
      draw();
    };

    let cancelled = false;
    let loading = false;
    const load = () => {
      if (loading) return;
      loading = true;
      import("./world").then(({ land, outlines }) => {
        if (cancelled) return;
        const vectors: number[] = [];
        for (const [lat10, n, ...runs] of land) {
          for (let k = 0; k < runs.length; k += 2) {
            for (let i = runs[k]; i < runs[k] + runs[k + 1]; i++) {
              vectors.push(...toVector(lat10 / 10, -180 + (i + 0.5) * (360 / n)));
            }
          }
        }
        /* Spread the dots so a phone's share still covers every continent. */
        const all = new Float32Array(vectors);
        const count = all.length / 3;
        const order = new Float32Array(all.length);
        let j = 0;
        for (let i = 0; i < count; i += 2) order.set(all.subarray(i * 3, i * 3 + 3), j++ * 3);
        for (let i = 1; i < count; i += 2) order.set(all.subarray(i * 3, i * 3 + 3), j++ * 3);
        dots = order;
        lines = outlines.map((o) => {
          const pts: [number, number][] = [];
          for (let i = 0; i < o.length; i += 2) pts.push([o[i] / 5, o[i + 1] / 5]);
          return ring(pts);
        });
        resize();
      });
    };

    let frame = 0;
    let last = 0;
    let onScreen = false;
    function loop(time: number) {
      frame = 0;
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0;
      last = time;
      lon -= speed * dt;
      draw();
      if (onScreen) frame = requestAnimationFrame(loop);
      else last = 0;
    }
    const wake = () => {
      if (!still && onScreen && !frame) frame = requestAnimationFrame(loop);
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) load();
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      wake();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelled = true;
      if (frame) cancelAnimationFrame(frame);
      near.disconnect();
      io.disconnect();
      ro.disconnect();
    };
  }, [markers]);

  return <canvas ref={ref} role="img" aria-label={label} className={`${styles.globe} size-full ${className}`} />;
}

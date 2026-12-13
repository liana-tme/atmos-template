/*
 * Scroll steps: layers that change (fade, move, grow, turn) as the page scrolls.
 * The steps of each layer are written in src/styles/tokens.css (--scroll-*), see the note there.
 *
 * One shared loop for the whole page: it runs only while the page is scrolling or a layer is still
 * settling, reads the scroll position once a frame and writes each layer's transform and opacity
 * straight to the element (no re-render). Page parts are measured once and again only when the page
 * size changes.
 */

type Values = { opacity: number; x: number; y: number; scale: number; rotate: number; skewY: number };
type Step = { target: string; values: Values; start: number; end: number; found: boolean };
type Layer = {
  el: HTMLElement;
  token: string;
  steps: Step[];
  spring: { k: number; c: number } | null;
  current: Values;
  velocity: Values;
  settled: boolean;
};

const START: Values = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, skewY: 0 };
const KEYS = Object.keys(START) as (keyof Values)[];

const layers = new Set<Layer>();
let frame = 0;
let lastTime = 0;
let observing = false;

function readToken(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace(/^"|"$/g, "");
}

function parseSteps(text: string): Step[] {
  return text
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [target, ...rest] = part.split(/\s+/);
      const values = { ...START };
      for (const m of rest.join(" ").matchAll(/(opacity|x|y|scale|rotate|skewY)\(([^)]+)\)/g)) {
        values[m[1] as keyof Values] = Number.parseFloat(m[2]);
      }
      return { target, values, start: 0, end: 0, found: false };
    });
}

function parseSpring(text: string) {
  const [k, c] = text.split(/\s+/).map(Number);
  return Number.isFinite(k) && Number.isFinite(c) ? { k, c } : null;
}

/* Where each step's part of the page starts and ends, in scroll positions. */
function measure(layer: Layer) {
  const text = readToken(layer.token);
  if (text) layer.steps = parseSteps(text);
  layer.spring = parseSpring(readToken(`${layer.token}-smooth`));
  const screen = window.innerHeight;
  for (const step of layer.steps) {
    const part = document.getElementById(step.target);
    step.found = !!part;
    if (!part) continue;
    const box = part.getBoundingClientRect();
    const top = box.top + window.scrollY;
    step.start = Math.max(0, top - screen);
    step.end = Math.max(step.start + 1, top + box.height - screen);
  }
}

/* The values a layer should have at scroll position y (always a fresh object). */
function target(layer: Layer, y: number): Values {
  let from = START;
  for (const step of layer.steps) {
    if (!step.found) continue;
    if (y <= step.start) return { ...from };
    if (y < step.end) {
      const t = (y - step.start) / (step.end - step.start);
      const out = { ...from };
      for (const key of KEYS) out[key] = from[key] + (step.values[key] - from[key]) * t;
      return out;
    }
    from = step.values;
  }
  return { ...from };
}

function write(layer: Layer) {
  const v = layer.current;
  layer.el.style.transform = `translate3d(${v.x}px, ${v.y}px, 0) scale(${v.scale}) rotate(${v.rotate}deg) skewY(${v.skewY}deg)`;
  layer.el.style.opacity = String(v.opacity);
  layer.el.dataset.hidden = v.opacity <= 0.001 || v.scale <= 0.001 ? "true" : "false";
}

function tick(time: number) {
  frame = 0;
  const dt = Math.min(0.05, lastTime ? (time - lastTime) / 1000 : 1 / 60);
  lastTime = time;
  const y = window.scrollY;
  let moving = false;
  for (const layer of layers) {
    const goal = target(layer, y);
    if (!layer.spring) {
      layer.current = goal;
      write(layer);
      continue;
    }
    // Follow the goal on a spring, in small sub-steps so it stays steady at any frame rate.
    const { k, c } = layer.spring;
    const sub = Math.ceil(dt / (1 / 240));
    const h = dt / sub;
    let still = true;
    for (const key of KEYS) {
      let x = layer.current[key];
      let v = layer.velocity[key];
      for (let i = 0; i < sub; i++) {
        v += (-k * (x - goal[key]) - c * v) * h;
        x += v * h;
      }
      const near = Math.abs(x - goal[key]) < 0.0005 * (key === "x" || key === "y" || key === "rotate" || key === "skewY" ? 100 : 1);
      if (near && Math.abs(v) < 0.01) {
        x = goal[key];
        v = 0;
      } else still = false;
      layer.current[key] = x;
      layer.velocity[key] = v;
    }
    layer.settled = still;
    if (!still) moving = true;
    write(layer);
  }
  if (moving) request();
  else lastTime = 0;
}

function request() {
  if (!frame) frame = requestAnimationFrame(tick);
}

function remeasure() {
  for (const layer of layers) measure(layer);
  request();
}

const resizeObserver = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(remeasure);

function startObserving() {
  if (observing) return;
  observing = true;
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", remeasure);
  resizeObserver?.observe(document.body);
}

function stopObserving() {
  if (!observing || layers.size) return;
  observing = false;
  removeEventListener("scroll", request);
  removeEventListener("resize", remeasure);
  resizeObserver?.disconnect();
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
}

/** Start driving an element by the steps in the token `token` (e.g. "--scroll-hero-sphere"). Returns a stop function. */
export function driveByScroll(el: HTMLElement, token: string) {
  const layer: Layer = {
    el,
    token,
    steps: [],
    spring: null,
    current: { ...START },
    velocity: { opacity: 0, x: 0, y: 0, scale: 0, rotate: 0, skewY: 0 },
    settled: true,
  };
  measure(layer);
  layer.current = target(layer, window.scrollY);
  write(layer);
  layers.add(layer);
  startObserving();
  // The page parts below may still be arriving (fonts, later sections): measure again once all is loaded.
  if (document.readyState !== "complete") addEventListener("load", remeasure, { once: true });
  document.fonts?.ready.then(remeasure);
  return () => {
    layers.delete(layer);
    stopObserving();
  };
}

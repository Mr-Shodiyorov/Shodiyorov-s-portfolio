"use client";

import { useEffect, useRef, type RefObject, type ReactNode } from "react";

const colors = [
  "#3B82F6",
  "#22D3EE",
  "#8B5CF6",
  "#F472B6",
  "#34D399",
  "#FFFFFF",
];
const grid = 8,
  lifetime = 500,
  radius = 98;
const randomIndex = (count: number) => Math.floor(Math.random() * count);
type Pixel = { x: number; y: number; born: number; color: string };

function letters(text: string) {
  return Array.from(text).map((char, i) =>
    /\s/.test(char) ? (
      char
    ) : (
      <span className="pixel-letter" key={i}>
        {char}
      </span>
    ),
  );
}

function createTrail(root: HTMLSpanElement, area: HTMLElement) {
  const expanded = area !== root;
  const lit = new Map<HTMLElement, number>();
  let timer: number | undefined;
  function cycle() {
    for (const [char, previous] of lit) {
      // Pick a different shade without remeasuring the heading.
      const next =
        (previous + 1 + randomIndex(colors.length - 1)) % colors.length;
      lit.set(char, next);
      char.style.color = colors[next];
    }
  }
  const canvas = document.createElement("canvas");
  canvas.className = "pixel-trail";
  canvas.setAttribute("aria-hidden", "true");
  area.append(canvas);
  const ctx = canvas.getContext("2d");
  const pixels: Pixel[] = [];
  let lastPaint: [number, number, number, number] | undefined;
  let frame = 0,
    last = "",
    pointer: { x: number; y: number } | null = null;
  const clear = () => {
    window.clearInterval(timer);
    timer = undefined;
    for (const char of lit.keys()) char.style.removeProperty("color");
    lit.clear();
  };
  function illuminate(x: number, y: number) {
    const chars = Array.from(
      root.querySelectorAll<HTMLElement>(".pixel-letter"),
    );
    const boxes = chars.map((char) => char.getBoundingClientRect());
    // Ignore the empty sides of shorter lines and the hidden rolling label.
    if (
      !boxes.some(
        (b) =>
          x >= b.left - 3 && x <= b.right + 3 && y >= b.top && y <= b.bottom,
      )
    ) {
      clear();
      return false;
    }
    const nearby = new Set<HTMLElement>();
    boxes.forEach((b, i) => {
      const distance = Math.hypot(
        x - b.left - b.width / 2,
        y - b.top - b.height / 2,
      );
      const char = chars[i];
      if (distance > radius) return;
      nearby.add(char);
      if (!lit.has(char)) {
        // Start with a vivid accent before cycling through white.
        const first = randomIndex(colors.length - 1);
        lit.set(char, first);
        char.style.color = colors[first];
      }
    });
    for (const char of lit.keys()) {
      if (nearby.has(char)) continue;
      char.style.removeProperty("color");
      lit.delete(char);
    }
    if (!lit.size) clear();
    else timer ??= window.setInterval(cycle, 100);
    return true;
  }
  function update(now: number) {
    if (!pointer) return;
    const { x, y } = pointer;
    if (overText) {
      if (!illuminate(x, y) && !expanded) {
        last = "";
        return;
      }
    } else if (lit.size) clear();
    const bounds = area.getBoundingClientRect();
    const gx = Math.floor((x - bounds.left) / grid),
      gy = Math.floor((y - bounds.top) / grid);
    const key = gx + "," + gy;
    if (key === last) return;
    last = key;
    const ratio = Math.min(expanded ? 1 : 2, window.devicePixelRatio || 1);
    const w = Math.ceil(bounds.width * ratio),
      h = Math.ceil(bounds.height * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    for (let i = 0; i < 12; i++) {
      const spread = i < 4 ? 2 : 5;
      const offset = () => Math.round((Math.random() - 0.5) * spread * 2);
      pixels.push({
        x: (gx + offset()) * grid + 4,
        y: (gy + offset()) * grid + 4,
        born: now,
        color: colors[randomIndex(colors.length)],
      });
    }
    if (pixels.length > 360) pixels.splice(0, pixels.length - 360);
  }
  function paint(now: number) {
    frame = 0;
    if (dirty) {
      dirty = false;
      update(now);
    }
    if (!ctx) return;
    if (lastPaint) ctx.clearRect(...lastPaint);
    const ratio = Math.min(expanded ? 1 : 2, window.devicePixelRatio || 1);
    let live = 0;
    let left = Infinity,
      top = Infinity,
      right = -Infinity,
      bottom = -Infinity;
    for (const p of pixels) {
      const remaining = 1 - (now - p.born) / lifetime;
      if (remaining <= 0) continue;
      pixels[live++] = p;
      const size = Math.ceil(6 * ratio * remaining);
      const x = Math.round(p.x * ratio - size / 2);
      const y = Math.round(p.y * ratio - size / 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = remaining;
      ctx.fillRect(x, y, size, size);
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x + size);
      bottom = Math.max(bottom, y + size);
    }
    pixels.length = live;
    // Repaint only the area occupied by the previous trail.
    lastPaint = live ? [left, top, right - left, bottom - top] : undefined;
    if (pixels.length) frame = requestAnimationFrame(paint);
  }
  let dirty = false,
    overText = false;
  function refresh() {
    if (!pointer) return;
    dirty = true;
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function leave() {
    pointer = null;
    last = "";
    clear();
  }
  return {
    move(x: number, y: number, onText: boolean) {
      overText = onText;
      pointer = { x, y };
      refresh();
    },
    leave,
    refresh,
    destroy() {
      cancelAnimationFrame(frame);
      leave();
      canvas.remove();
    },
  };
}

export function KineticPixelText({
  children,
  trailArea,
}: {
  trailArea?: RefObject<HTMLElement | null>;
  children: string | ((split: typeof letters) => ReactNode);
}) {
  const root = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const text = root.current!;
    const area = trailArea?.current ?? text;
    const media = matchMedia(
      "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    let trail: ReturnType<typeof createTrail> | undefined;
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      trail ??= createTrail(text, area);
      trail.move(
        e.clientX,
        e.clientY,
        e.target instanceof Node && text.contains(e.target),
      );
    }
    function reset() {
      trail?.leave();
    }
    function refresh(e: TransitionEvent) {
      if (e.propertyName === "transform") trail?.refresh();
    }
    function dispose() {
      area.removeEventListener("pointerenter", move);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", reset);
      area.removeEventListener("pointercancel", reset);
      text.removeEventListener("transitionend", refresh);
      window.removeEventListener("blur", reset);
      trail?.destroy();
      trail = undefined;
    }
    function sync() {
      dispose();
      if (!media.matches) return;
      area.addEventListener("pointerenter", move);
      area.addEventListener("pointermove", move);
      area.addEventListener("pointerleave", reset);
      area.addEventListener("pointercancel", reset);
      text.addEventListener("transitionend", refresh);
      window.addEventListener("blur", reset);
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      dispose();
    };
  }, [trailArea]);
  return (
    <span className="pixel-text" ref={root}>
      {typeof children === "string" ? letters(children) : children(letters)}
    </span>
  );
}

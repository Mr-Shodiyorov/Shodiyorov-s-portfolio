"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { DemoProps } from "./BuildDemos";

const labels = {
  en: [
    "Play a round",
    "Play again",
    "Move the left paddle · ↑ ↓",
    "Pause",
    "Resume",
    "You win",
    "Point to CPU",
  ],
  uz: [
    "O‘ynash",
    "Yana o‘ynash",
    "Chap raketkani siljiting · ↑ ↓",
    "Pauza",
    "Davom etish",
    "Yutdingiz",
    "Kompyuterga ochko",
  ],
  ru: [
    "Сыграть",
    "Ещё раз",
    "Двигайте левую ракетку · ↑ ↓",
    "Пауза",
    "Продолжить",
    "Вы победили",
    "Очко компьютера",
  ],
};
export function PaddleGame({ active, lang, reduced }: DemoProps) {
  const t = labels[lang];
  const court = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLDivElement>(null),
    right = useRef<HTMLDivElement>(null),
    ball = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState([0, 0]);
  const [phase, setPhase] = useState<
    "idle" | "playing" | "paused" | "win" | "loss"
  >("idle");
  const pos = useRef({
    x: 0.7,
    y: 0.22,
    vx: -0.45,
    vy: 0.36,
    left: 0.35,
    right: 0.65,
  });
  const running = phase === "playing";
  function toggle() {
    if (running) return setPhase("paused");
    if (phase !== "paused")
      pos.current = {
        x: 0.7,
        y: 0.22,
        vx: -0.45,
        vy: 0.36,
        left: 0.35,
        right: 0.65,
      };
    setPhase("playing");
    court.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!running) return;
    if (!active) {
      setPhase("paused");
      return;
    }
    const area = court.current!,
      p = pos.current;
    let frame = 0,
      last = performance.now(),
      key = 0;
    const clamp = (v: number) => Math.min(0.89, Math.max(0.11, v));
    const trail = Array.from(
      area.querySelectorAll<HTMLElement>(".rally-tail"),
    ).map((node) => ({ node, x: p.x, y: p.y }));
    let radius = ball.current!.offsetWidth / 2,
      bat = left.current!.offsetWidth;
    let width = area.clientWidth,
      height = area.clientHeight;
    const observer = new ResizeObserver(() => {
      radius = ball.current!.offsetWidth / 2;
      bat = left.current!.offsetWidth;
      width = area.clientWidth;
      height = area.clientHeight;
    });
    observer.observe(area);
    function move(e: PointerEvent) {
      p.left = clamp(
        (e.clientY - area.getBoundingClientRect().top) /
          area.getBoundingClientRect().height,
      );
    }
    function keys(e: KeyboardEvent) {
      if (e.key === "Escape") setPhase("paused");
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        key = e.type === "keyup" ? 0 : e.key === "ArrowUp" ? -1 : 1;
      }
    }
    function pause() {
      setPhase("paused");
    }
    const sparks = new Set<HTMLElement>();
    function impact() {
      if (reduced) return;
      area.dispatchEvent(new Event("rally-hit", { bubbles: true }));
      for (let i = 0; i < 9; i++) {
        const dot = document.createElement("i");
        dot.className = "impact";
        dot.style.left = p.x * 100 + "%";
        dot.style.top = p.y * 100 + "%";
        area.appendChild(dot);
        sparks.add(dot);
        const a = (i * Math.PI * 2) / 9;
        const animation = dot.animate(
          [
            { transform: "scale(1)", opacity: 1 },
            {
              transform: `translate(${Math.cos(a) * 44}px,${Math.sin(a) * 44}px) rotate(90deg) scale(0)`,
              opacity: 0,
            },
          ],
          { duration: 370, easing: "ease-out" },
        );
        animation.onfinish = () => {
          dot.remove();
          sparks.delete(dot);
        };
      }
    }
    impact();
    function tick(now: number) {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      p.left = clamp(p.left + key * dt * 1.25);
      p.right = clamp(
        p.right + Math.max(-0.47 * dt, Math.min(0.47 * dt, p.y - p.right)),
      );
      p.x += dt * p.vx;
      p.y += dt * p.vy;

      const edge = radius / height;
      if (p.y < edge || p.y > 1 - edge) {
        p.y = Math.max(edge, Math.min(1 - edge, p.y));
        p.vy *= -1;
      }
      const wall = 0.035 + (radius + bat) / width;
      const toLeft = p.vx < 0;
      if (toLeft ? p.x <= wall : p.x >= 1 - wall) {
        const diff = p.y - (toLeft ? p.left : p.right);
        if (Math.abs(diff) <= 0.11 + edge) {
          impact();
          p.x = toLeft ? wall : 1 - wall;
          p.vx = (toLeft ? 1 : -1) * Math.min(0.95, Math.abs(p.vx) * 1.09);
          p.vy = Math.max(-0.88, Math.min(0.88, diff * 6 + p.vy * 0.3));
        } else {
          setScore(([a, b]) => (toLeft ? [a, b + 1] : [a + 1, b]));
          setPhase(toLeft ? "loss" : "win");
          return;
        }
      }
      let tx = p.x,
        ty = p.y;
      const follow = 1 - Math.exp(-dt * 36);
      for (const ghost of trail) {
        ghost.x += (tx - ghost.x) * follow;
        ghost.y += (ty - ghost.y) * follow;
        ghost.node.style.transform = `translate(${ghost.x * width}px,${ghost.y * height}px)`;
        tx = ghost.x;
        ty = ghost.y;
      }
      left.current!.style.transform = "translateY(" + p.left * height + "px)";
      right.current!.style.transform = "translateY(" + p.right * height + "px)";
      ball.current!.style.transform =
        "translate(" + p.x * width + "px," + p.y * height + "px)";
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerdown", move);
    area.addEventListener("keydown", keys);
    area.addEventListener("keyup", keys);
    window.addEventListener("blur", pause);
    return () => {
      sparks.forEach((dot) => dot.remove());
      cancelAnimationFrame(frame);
      observer.disconnect();
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerdown", move);
      area.removeEventListener("keydown", keys);
      area.removeEventListener("keyup", keys);
      window.removeEventListener("blur", pause);
    };
  }, [active, running, reduced]);
  return (
    <div
      className="court"
      ref={court}
      data-idle={phase === "idle"}
      data-running={running}
      data-paused={phase === "paused"}
      tabIndex={-1}
      aria-label={t[2]}
      role="group"
      onBlur={(e) => {
        if (running && !e.currentTarget.contains(e.relatedTarget))
          setPhase("paused");
      }}
    >
      <div className="court-score" aria-live="polite">
        {score[0]} <span>{score[1]}</span>
      </div>
      <div className="bat player" ref={left} />
      <div className="bat cpu" ref={right} />
      <div className="game-ball" ref={ball} />
      {!reduced &&
        Array.from({ length: 5 }, (_, i) => (
          <i
            key={i}
            aria-hidden
            className="rally-tail"
            style={{
              animationDelay: -5 + (i + 1) * 0.034 + "s",
              width: `calc(clamp(11px, 2.6cqw, 24px) * ${1 - (i + 1) * 0.12})`,
              opacity: 0.55 - i * 0.1,
            }}
          />
        ))}
      {running ? (
        <button className="pause-game" onClick={toggle} aria-label={t[3]}>
          <Pause size={18} />
        </button>
      ) : (
        <div className="game-start">
          <button className="play-action" onClick={toggle}>
            {phase === "win" || phase === "loss" ? (
              <RotateCcw size={17} />
            ) : (
              <Play fill="currentColor" size={15} />
            )}
            {phase === "idle" ? t[0] : phase === "paused" ? t[4] : t[1]}
          </button>
          <span aria-live="polite">
            {phase === "win" ? t[5] : phase === "loss" ? t[6] : t[2]}
          </span>
        </div>
      )}
    </div>
  );
}

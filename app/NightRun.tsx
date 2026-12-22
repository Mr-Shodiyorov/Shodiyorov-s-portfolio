import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, ArrowUp, Pause, Play } from "lucide-react";
import type { DemoProps } from "./BuildDemos";
import { scenery, sprite, vent } from "./skyline";

type Phase = "idle" | "run" | "pause" | "over";
const copy = {
  en: ["Jump", "Pause", "Resume", "Restart", "Score"],
  uz: ["Sakrash", "Pauza", "Davom etish", "Qayta", "Ochko"],
  ru: ["Прыжок", "Пауза", "Продолжить", "Заново", "Счёт"],
};
const initial = () => ({ distance: 0, lift: 0, speed: 0, score: 0, obstacle: 0.73 });
type Run = ReturnType<typeof initial>;
function advance(s: Run, dt: number, width: number) {
  const speed = Math.min(width * 0.39, 112) * (1 + Math.min(0.55, s.score * 0.04));
  const dx = dt * speed;
  s.distance += dx;
  s.obstacle -= dx / width;
  s.speed -= 515 * dt;
  s.lift = Math.max(0, s.lift + s.speed * dt);
  const gap = (s.obstacle - 0.24) * width;
  if (gap < 11 && gap > -7 && s.lift < 11) return "over";
  if (gap < -10) {
    s.score++;
    s.obstacle = Math.max(1.02, 0.24 + (speed * 1.18) / width) + Math.random() * 0.22;
    return "point";
  }
}
function display(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
  const h = (canvas.height = Math.round(Math.min(288, Math.max(188, 125 / aspect))));
  const w = (canvas.width = Math.round(h * aspect));
  const draw = scenery(ctx),
    ground = Math.round(h * 0.73);
  return (s: Run, frame: number) => {
    draw(s.distance);
    sprite(ctx, Math.round(w * 0.24), ground - 9 - Math.round(s.lift), frame);
    vent(ctx, Math.round(s.obstacle * w), ground);
  };
}
function run(canvas: HTMLCanvasElement, s: Run, finish: (over: boolean) => void) {
  const paint = display(canvas);
  let last = performance.now(),
    frame = 0;
  function tick(now: number) {
    const event = advance(s, Math.min(0.034, (now - last) / 1000), canvas.width);
    last = now;
    paint(s, Math.floor(s.distance / 12) % 2);
    if (event) finish(event === "over");
    if (event !== "over") frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
function useSurface(
  canvas: React.RefObject<HTMLCanvasElement | null>,
  game: React.RefObject<Run>,
  phase: Phase,
  active: boolean,
  finish: (over: boolean | null) => void,
) {
  useEffect(() => {
    function pause() {
      if (phase === "run") finish(null);
    }
    const el = canvas.current!;
    const resize = new ResizeObserver(() => {
      if (phase !== "run") display(el)(game.current, 0);
      else if (
        el.clientWidth &&
        Math.abs(el.clientWidth / el.clientHeight - el.width / el.height) > 0.05
      )
        pause();
    });
    resize.observe(el);
    const stop = phase === "run" && active ? run(el, game.current, finish) : null;
    const deactivate = !active ? requestAnimationFrame(pause) : 0;
    window.addEventListener("blur", pause);
    return () => {
      cancelAnimationFrame(deactivate);
      stop?.();
      resize.disconnect();
      window.removeEventListener("blur", pause);
    };
  }, [active, phase, canvas, game, finish]);
}
function useRun(active: boolean) {
  const canvas = useRef<HTMLCanvasElement>(null),
    game = useRef(initial());
  const [phase, set] = useState<Phase>("idle"),
    [score, count] = useState(0);
  function jump(reset = false) {
    if (reset || phase === "over") {
      Object.assign(game.current, initial());
      count(0);
    }
    // A vent occupies more of a narrow screen, so give the cat extra airtime.
    if (!game.current.lift) game.current.speed = (canvas.current?.width ?? 300) < 210 ? 192 : 152;
    set("run");
  }
  function pause() {
    set((old) => (old === "run" ? "pause" : old));
  }
  const finish = useCallback((over: boolean | null) => {
    count(game.current.score);
    if (over === null) set("pause");
    else if (over) set("over");
  }, []);
  useSurface(canvas, game, phase, active, finish);
  return { canvas, phase, score, jump, pause };
}
function useJumpKey(active: boolean, jump: () => void) {
  useEffect(() => {
    if (!active) return;
    function key(e: KeyboardEvent) {
      if (e.code !== "Space" || e.target !== document.body) return;
      e.preventDefault();
      if (!e.repeat) jump();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [active, jump]);
}
export default function NightRun({ lang, active }: DemoProps) {
  const { canvas, phase, score, jump, pause } = useRun(active);
  useJumpKey(active, jump);
  const t = copy[lang],
    running = phase === "run";
  const action = phase === "over" ? 3 : phase === "pause" ? 2 : 0;
  const Icon = [ArrowUp, Pause, Play, RotateCcw][action];
  return (
    <div
      className="night"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) pause();
      }}
    >
      <div className="run-moon" />
      <canvas ref={canvas} aria-hidden />
      <div className="run-score">
        <span>{t[4]}</span>
        <output>{String(score).padStart(3, "0")}</output>
      </div>
      <button
        className="run-jump"
        onClick={() => jump()}
        onKeyDown={(e) => {
          if (e.key === "Escape") pause();
        }}
      >
        <span>
          <Icon size={18} />
          {t[action]}
        </span>
      </button>
      {phase !== "idle" && (
        <div className="run-tools">
          {running && (
            <button aria-label={t[1]} onClick={pause}>
              <Pause size={17} />
            </button>
          )}
          {phase !== "over" && (
            <button aria-label={t[3]} onClick={() => jump(true)}>
              <RotateCcw size={17} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

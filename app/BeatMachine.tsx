import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Play, Square, Shuffle, RotateCcw } from "lucide-react";
import type { DemoProps } from "./BuildDemos";

const words = {
  en: ["Play", "Stop", "Shuffle", "Reset", "Tempo"],
  uz: ["Ijro", "To‘xta", "Aralashtirish", "Tiklash", "Temp"],
  ru: ["Пуск", "Стоп", "Случайный ритм", "Сброс", "Темп"],
};
const tracks = ["Kick", "Snare", "Hat", "Bass"];
const seed = [
  1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1, 0, 1,
];

function strike(ctx: AudioContext, row: number, col: number) {
  const t = ctx.currentTime,
    g = ctx.createGain(),
    osc = ctx.createOscillator();
  const length = [0.24, 0.13, 0.045, 0.28][row];
  const pitch = [160, 295, 4800, [98, 147, 165, 196, 147, 130.8, 110, 82.4][col]][row];
  osc.type = row === 1 ? "triangle" : row === 2 ? "square" : "sine";
  osc.frequency.setValueAtTime(pitch, t);
  if (row < 3) osc.frequency.exponentialRampToValueAtTime([42, 130, 6500][row], t + length * 0.6);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime([0.32, 0.15, 0.019, 0.22][row], t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(g).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length);
}
function useBeat(active: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  const [bpm, tempo] = useState(112);
  const [step, move] = useState(-1);
  const [pads, edit] = useState(seed);
  const playing = step >= 0;
  const sequence = useRef(pads);
  useEffect(() => {
    sequence.current = pads;
  }, [pads]);
  function audio() {
    const ac = (ctx.current ??= new AudioContext());
    if (ac.state === "suspended") void ac.resume();
    return ac;
  }
  useEffect(
    () => () => {
      void ctx.current?.close();
      ctx.current = null;
    },
    [],
  );
  useEffect(() => {
    if (!active) {
      const frame = requestAnimationFrame(() => move(-1));
      return () => cancelAnimationFrame(frame);
    }
  }, [active]);
  useEffect(() => {
    if (!playing || !active) return;
    const timer = setInterval(() => move((s) => (s + 1) % 8), 30000 / bpm);
    return () => clearInterval(timer);
  }, [playing, active, bpm]);
  useEffect(() => {
    if (step < 0 || !active || !ctx.current) return;
    tracks.forEach((_, i) => {
      if (sequence.current[i * 8 + step]) strike(ctx.current!, i, step);
    });
  }, [step, active]);
  function play() {
    audio();
    move(step < 0 ? 0 : -1);
  }
  function paint(i: number, on: number) {
    edit((old) => old.map((v, k) => (k === i ? on : v)));
    if (on && step < 0) strike(audio(), Math.floor(i / 8), i % 8);
  }
  return { step, pads, bpm, tempo, paint, play, edit };
}
type Beat = ReturnType<typeof useBeat>;
function Pads({ beat: b }: { beat: Beat }) {
  const drag = useRef<{ value: number; last: number } | null>(null);
  function trace(e: PointerEvent) {
    if (!drag.current) return;
    const key = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-key]");
    if (!key || !e.currentTarget.contains(key)) return;
    const i = Number(key.dataset.key);
    if (drag.current.last === i) return;
    drag.current.last = i;
    b.paint(i, drag.current.value);
  }
  return (
    <div className="pad-grid" onPointerMove={trace} onLostPointerCapture={() => (drag.current = null)}>
      {b.pads.map((v, i) => (
        <button
          key={i}
          data-key={i}
          data-track={Math.floor(i / 8)}
          data-lit={i % 8 === b.step}
          aria-label={tracks[Math.floor(i / 8)] + " " + ((i % 8) + 1)}
          aria-pressed={!!v}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { value: 1 - v, last: i };
            b.paint(i, 1 - v);
          }}
          onClick={(e) => {
            if (e.detail === 0) b.paint(i, 1 - v);
          }}
        >
          <span>{String(i + 1).padStart(2, "0")}</span>
        </button>
      ))}
    </div>
  );
}
function Scope({ beat: b }: { beat: Beat }) {
  return (
    <div className="beat-scope" aria-hidden>
      <div>
        <b>{b.bpm}</b> BPM
      </div>
      <div className="meter">
        {Array.from({ length: 64 }, (_, i) => {
          const amplitude = b.pads.reduce((n, v, k) => (k % 8 === Math.floor(i / 8) ? n + v : n), 0);
          const level =
            8 + Math.abs(Math.sin(i * 5.2) * Math.cos(i * 0.13 + b.step)) * (25 + amplitude * 18);
          return <i key={i} style={{ height: level + "%" }} data-lit={Math.floor(i / 8) === b.step} />;
        })}
      </div>
      <div>
        {String(Math.max(0, b.step) + 1).padStart(2, "0")} / 08
        <br />
        STEREO
      </div>
    </div>
  );
}
export default function BeatMachine({ lang, active }: DemoProps) {
  const beat = useBeat(active),
    t = words[lang],
    on = beat.step >= 0;
  return (
    <div className="beat-box">
      <div className="beat-top">
        <b>
          Sh<span>.</span> 08
        </b>
        <small>RHYTHM MACHINE</small>
        <i />
      </div>
      <Scope beat={beat} />
      <Pads beat={beat} />
      <div className="transport">
        <button
          aria-label={t[3]}
          onClick={() => {
            beat.edit(seed);
            beat.tempo(112);
          }}
        >
          <RotateCcw />
        </button>
        <button
          aria-label={t[2]}
          onClick={() => beat.edit(seed.map(() => Number(Math.random() > 0.61)))}
        >
          <Shuffle />
        </button>
        <input
          aria-label={t[4]}
          type="range"
          min={72}
          max={168}
          value={beat.bpm}
          onChange={(e) => beat.tempo(e.target.valueAsNumber)}
        />
        <button onClick={beat.play}>
          {on ? <Square fill="currentColor" /> : <Play fill="currentColor" />}
          {t[Number(on)]}
        </button>
      </div>
    </div>
  );
}

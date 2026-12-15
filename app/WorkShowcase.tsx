"use client";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  useInView,
  type MotionValue,
  type MotionStyle,
  useMotionValueEvent,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { copy, projectNotes, type Language } from "./content";
import { KineticPixelText } from "./KineticPixelText";
import { Magnetic } from "./shell";
import { useFine } from "./kinetic";
import projects from "./projects";
import { portfolioShots, type Shot } from "./work-media";
type Preview = { slot: number; index: number; anchor: HTMLButtonElement };
function ProjectPreview({
  preview,
  lang,
}: {
  preview: Preview;
  lang: Language;
}) {
  const { index, anchor } = preview;
  const project = projects[index];
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const box = ref.current!;
    const stage = anchor.closest<HTMLElement>(".stage")!;
    let frame = 0;
    function place() {
      frame = 0;
      const area = stage.getBoundingClientRect(),
        target = anchor.getBoundingClientRect();
      const right = target.left + target.width / 2 < innerWidth / 2;
      const width = box.offsetWidth,
        height = box.offsetHeight;
      const left = right ? target.right + 26 : target.left - width - 26;
      const top = Math.max(area.top + 14, 14);
      const bottom = Math.min(innerHeight, area.bottom) - height - 14;
      const y = Math.min(
        bottom,
        Math.max(top, target.top + (target.height - height) / 2),
      );
      box.style.left =
        Math.max(14, Math.min(area.width - width - 14, left - area.left)) +
        "px";
      box.style.top = Math.max(14, y - area.top) + "px";
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(place);
    }
    place();
    const resize = new ResizeObserver(queue);
    resize.observe(box);
    resize.observe(stage);
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(frame);
    };
  }, [anchor]);
  return (
    <motion.div
      ref={ref}
      role="tooltip"
      id="project-preview"
      className="project-preview"
      initial={reduced ? false : { opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 5, scale: 0.97 }}
      transition={{ duration: reduced ? 0 : 0.19, ease: [0.2, 0.74, 0.2, 1] }}
    >
      <div className="preview-index">
        <span>
          {copy[lang].title}　0{index + 1} / 0{projects.length}
        </span>
        <ArrowUpRight size={20} />
      </div>
      <strong>{project.title}</strong>
      <p>{projectNotes[lang][index]}</p>
      <div className="preview-tech">
        {project.tech
          .filter((t) => t !== "Netlify")
          .map((t) => (
            <span key={t}>{t}</span>
          ))}
      </div>
    </motion.div>
  );
}

const layers = { front: "z-30", middle: "z-10", back: "z-0" };
type CardProps = {
  shot: Shot;
  slot: number;
  progress: MotionValue<number>;
  entranceOpacity: MotionValue<number>;
  entranceLift: MotionValue<number>;
  entranceVisibility: MotionValue<"hidden" | "visible">;
  x: MotionValue<number>;
  y: MotionValue<number>;
  show: (v?: Preview) => void;
  active: boolean;
  select: (id: number) => void;
  paused: boolean;
};
function MediaCard({
  shot,
  slot,
  progress,
  entranceOpacity,
  entranceLift,
  entranceVisibility,
  x,
  y,
  show,
  active,
  select,
  paused,
}: CardProps) {
  const { depth, center, lane, mobileLane, video } = shot;
  const i = shot.id - 1,
    p = projects[i];
  const image = shot.image ?? p.image;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const visible = useInView(ref);
  const clip = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = clip.current;
    if (!el) return;
    const sync = () => {
      if (visible && !paused && !reduced && !document.hidden)
        el.play().catch(() => {});
      else el.pause();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [visible, paused, reduced, video]);
  const strength = depth === "front" ? 38 : depth === "middle" ? 23 : 12;
  // Project a horizontal arc. The cards approach the camera at either
  // edge, so lateral speed and apparent size grow together.
  const turn = useTransform(progress, (v) =>
    Math.max(-1.36, Math.min(1.36, (center - v) * 4.55)),
  );
  const distance = useTransform(turn, (t) => 1 / (0.18 + 0.82 * Math.cos(t)));
  const transform = useTransform(() => {
    const t = turn.get();
    const zoom = distance.get();
    const offset = 37 * Math.sin(t) * zoom;
    const pitch = (lane - 50) * 0.62;
    return [
      `translate3d(calc(${offset}vw + ${x.get() * strength}px), calc(var(--track) * ${zoom}svh + ${y.get() * strength + (reduced ? 0 : entranceLift.get())}px), 0)`,
      "perspective(clamp(290px, 36vw, 680px))",
      `rotateY(${-t * 47}deg) rotateX(${pitch}deg) rotateZ(${pitch * t * 0.52}deg)`,
      `scale(${1 + (zoom - 1) * 1.45})`,
    ].join(" ");
  });
  const style = {
    "--lane": lane - 50,
    "--mobile-lane": mobileLane - 50,
    "--shot-entrance": entranceOpacity,
    visibility: entranceVisibility,
    transform,
  } as MotionStyle;
  return (
    <motion.button
      ref={ref}
      style={style}
      className={"shot " + depth + " " + layers[depth]}
      tabIndex={visible ? 0 : -1}
      aria-describedby={active ? "project-preview" : undefined}
      onPointerEnter={(e) => {
        if (
          e.pointerType === "mouse" &&
          matchMedia("(pointer: fine) and (hover: hover)").matches
        )
          show({ index: i, slot, anchor: e.currentTarget });
      }}
      onPointerLeave={() => show()}
      onPointerCancel={() => show()}
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible"))
          show({ index: i, slot, anchor: e.currentTarget });
      }}
      onBlur={() => show()}
      onKeyDown={(e) => {
        if (e.key === "Escape") show();
      }}
      onClick={() => {
        show();
        select(p.id);
      }}
      aria-label={p.title}
    >
      <span className="media-frame">
        {video ? (
          <video
            ref={clip}
            poster={image}
            muted
            loop
            playsInline
            preload="none"
            src={video}
          />
        ) : (
          <img src={image} alt="" loading="lazy" decoding="async" />
        )}
      </span>
    </motion.button>
  );
}

type Props = {
  lang: Language;
  select: (id: number) => void;
  onView: () => void;
  paused: boolean;
  shots?: Shot[];
};
export function WorkShowcase({
  lang,
  select,
  onView,
  paused,
  shots = portfolioShots,
}: Props) {
  const c = copy[lang];
  const [preview, show] = useState<Preview>();
  const fine = useFine(),
    reduced = useReducedMotion();
  const runway = useRef<HTMLDivElement>(null),
    stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: runway,
    offset: ["start start", "end end"],
  });
  const { scrollYProgress: approach } = useScroll({
    target: runway,
    offset: ["start end", "start start"],
  });
  const stageOpacity = useTransform(approach, [0.98, 1], [0, 1]);
  const entryEnd = 0.14;
  const textEnd = 0.055;
  const cardsStart = 0.065;
  const x = useSpring(0),
    y = useSpring(0);
  const progress = useTransform(scrollYProgress, (value) =>
    reduced ? 0 : Math.max(0, (value - entryEnd) / (1 - entryEnd)),
  );
  // Hold the ink dark until the blue wash reaches the middle of its range.
  const bg = useTransform(
    progress,
    [0, 0.21, 0.45, 0.503, 0.521, 0.59],
    ["#F7FAFF", "#F5F5F3", "#F5F5F3", "#BDD7FF", "#304DB0", "#0A0A0A"],
  );
  const inversion = [0.45, 0.509, 0.526, 0.59];
  const [exited, setExited] = useState(false);
  const [ready, setReady] = useState(true);
  useEffect(() => {
    setReady(!!reduced || scrollYProgress.get() >= textEnd / 2);
  }, [reduced, scrollYProgress]);
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const visible = value >= textEnd / 2;
    if (visible !== ready) setReady(visible);
  });
  useMotionValueEvent(progress, "change", (v) => {
    if (v >= 0.97 !== exited) {
      setExited(v >= 0.97);
      show(undefined);
    }
  });
  const halo = useTransform(
    progress,
    [0.45, 0.505, 0.516, 0.55],
    [0, 0, 0.5, 0],
  );
  const ink = useTransform(progress, inversion, [
    "#111111",
    "#0C153C",
    "#F0F7FF",
    "#FFFFFF",
  ]);
  const scale = useTransform(progress, [0, 1], [1, 0.78]);
  const buttonY = useTransform(scale, (value) => `${(value - 1) * 50}%`);
  const lift = useTransform(
    scrollYProgress,
    [0, textEnd, 0.828, 1],
    ["20px", "0px", "0px", "-48svh"],
  );
  const opacity = useTransform(progress, [0.8, 1], [1, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, textEnd], [0, 1]);
  const entranceOpacity = useTransform(
    scrollYProgress,
    [cardsStart, entryEnd],
    [0, 1],
  );
  const entranceLift = useTransform(
    scrollYProgress,
    [cardsStart, entryEnd],
    [16, 0],
  );
  const entranceVisibility = useTransform(scrollYProgress, (value) =>
    value > cardsStart ? "visible" : "hidden",
  );
  const settleScale = useTransform(scrollYProgress, [0, textEnd], [0.976, 1]);
  const filter = useTransform(
    scrollYProgress,
    [0, textEnd, 0.828, 1],
    ["blur(6px)", "blur(0px)", "blur(0px)", "blur(16px)"],
  );
  const buttonText = useTransform(progress, inversion, [
    "#FFFFFF",
    "#FFFFFF",
    "#0A0A0A",
    "#0A0A0A",
  ]);
  const theme = {
    backgroundColor: bg,
    color: ink,
    opacity: reduced ? 1 : stageOpacity,
    "--halo": halo,
    "--button-bg": ink,
    "--button-fg": buttonText,
  } as MotionStyle;
  return (
    <div ref={runway} className="work-runway relative">
      <div className="work-nav-anchor" id="works" />
      <motion.div
        className="stage sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center"
        ref={stage}
        inert={exited || (!reduced && !ready)}
        data-lang={lang}
        style={theme}
        onPointerMove={
          fine
            ? (e) => {
                const r = e.currentTarget.getBoundingClientRect();
                x.set((e.clientX - r.left) / r.width - 0.5);
                y.set((e.clientY - r.top) / r.height - 0.5);
              }
            : undefined
        }
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
          show(undefined);
        }}
      >
        <motion.div
          className="work-layers"
          style={
            reduced
              ? undefined
              : { y: lift, opacity, filter, scale: settleScale }
          }
        >
          <div className="work-lockup relative">
            <motion.h2
              style={{ scale, opacity: headingOpacity }}
              aria-label={c.title}
            >
              <KineticPixelText trailArea={stage}>
                {(split) =>
                  c.title.split(" ").map((word) => (
                    <span className="title-line" key={word}>
                      {split(word)}
                    </span>
                  ))
                }
              </KineticPixelText>
            </motion.h2>
            <motion.div
              className="work-action"
              style={{ y: buttonY, opacity: headingOpacity }}
            >
              <Magnetic onClick={onView}>{c.view}</Magnetic>
            </motion.div>
          </div>
          {shots.map((shot, slot) => (
            <MediaCard
              key={slot}
              shot={shot}
              slot={slot}
              progress={progress}
              entranceOpacity={entranceOpacity}
              entranceLift={entranceLift}
              entranceVisibility={entranceVisibility}
              x={x}
              y={y}
              active={preview?.slot === slot}
              select={select}
              show={show}
              paused={paused || exited}
            />
          ))}
        </motion.div>
        <AnimatePresence mode="wait">
          {preview && !paused && (
            <ProjectPreview key={preview.slot} preview={preview} lang={lang} />
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

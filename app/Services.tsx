"use client";
import {
  animate,
  type MotionValue,
  motion,
  useInView,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { copy, studio, type Language } from "./content";
import { KineticPixelText } from "./KineticPixelText";
import { ServiceModels } from "./ServiceModels";

const tech = [
  "HTML5　/　CSS3",
  "React　/　TypeScript",
  "JavaScript　/　useReducer",
  "React　/　Tailwind CSS",
];
const ease = [0.22, 0.76, 0.23, 1] as const;

const notes = {
  en: [
    "Layouts that adapt from a phone to a widescreen display.",
    "Menus, sliders and controls that respond to every tap and drag.",
    "Timed quizzes and two-player games you can play in a browser.",
    "Product browsing, filters and a cart that works on any screen.",
  ],
  uz: [
    "Telefondan keng monitorgacha moslashadigan maketlar.",
    "Bosish va surishga javob beradigan menyular va slayderlar.",
    "Brauzerda vaqtga qarshi viktorinalar va ikki kishilik o‘yinlar.",
    "Har qanday ekranda qulay katalog, filtrlar va savat.",
  ],
  ru: [
    "Макеты для любых экранов, от телефона до широкого монитора.",
    "Меню и слайдеры, которые реагируют на касания и жесты.",
    "Викторины на время и игры для двоих прямо в браузере.",
    "Каталог, фильтры и корзина для любого экрана.",
  ],
};

const accents = ["#548aff", "#9964ff", "#ff6847", "#35c6af"];
const stops = [0.125, 0.375, 0.625, 0.875];

// Split compound titles at their natural break, including Russian nonbreaking hyphens.
function lines(title: string) {
  const boundary = title.search(/[ ‑-]/);
  return boundary < 0 ? [title, ""] : [
    title.slice(0, boundary + Number(title[boundary] !== " ")),
    title.slice(boundary + 1),
  ];
}

function LightRibbon({ progress }: { progress: MotionValue<number> }) {
  const rotate = useTransform(progress, [0, 1], [-18, 20]);
  const y = useTransform(progress, stops, ["-4%", "6%", "-6%", "4%"]);
  return (
    <motion.svg aria-hidden className="build-ribbon" viewBox="0 0 1400 600"
      preserveAspectRatio="none" style={{ rotate, y }}>
      {Array.from({ length: 42 }, (_, i) => (
        <path key={i} fill="none" stroke="currentColor" strokeWidth="1.2"
          opacity={0.15 + i / 75}
          d={`M-40 ${130 + i * 9} C400 ${790 - i * 16} 820 ${-200 + i * 19} 1440 ${370 - i * 6}`} />
      ))}
    </motion.svg>
  );
}

export function Capabilities({
  lang,
  models,
}: {
  lang: Language;
  models: boolean;
}) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const liveModels = models && !reduced;
  const nearby = useInView(track, { margin: "1600px", once: true });
  const [loaded, setLoaded] = useState(false);
  const ready = useCallback(() => setLoaded(true), []);
  const failed = useCallback(() => setLoaded(false), []);
  const c = copy[lang];
  const [index, setIndex] = useState(0);
  const { scrollYProgress: arrival } = useScroll({
    target: track,
    offset: ["start end", "start start"],
  });
  const { scrollYProgress: progress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });
  useMotionValueEvent(progress, "change", (value) => {
    if (!reduced) setIndex(Math.min(3, Math.floor(value * 4)));
  });

  const lift = useTransform(arrival, [0.1, 1], ["-28%", "0%"]);
  const opening = useTransform(arrival, [0.08, 0.85], [0, 1]);
  const spread = useTransform(arrival, [0.12, 1], [0.36, 1]);
  // Let the incoming poster settle even if scrolling stops on a chapter boundary.
  const fold = useMotionValue(0);
  const previous = useRef(index);
  useEffect(() => {
    const direction = Math.sign(index - previous.current);
    previous.current = index;
    if (reduced || !direction) {
      fold.set(0);
      return;
    }
    fold.set(direction);
    const turn = animate(fold, 0, { duration: 0.62, ease });
    return () => turn.stop();
  }, [index, reduced, fold]);
  const opacity = useTransform(fold, value => 1 - Math.abs(value));
  const rotateX = useTransform(fold, [-1, 1], [72, -72]);
  const x = useTransform(fold, [-1, 1], ["-18%", "18%"]);
  const scale = useTransform(opacity, [0, 1], [0.48, 1]);
  const title = lang === "en" && index === 3 ? "Online stores" : c.services[index];
  const [first, second] = lines(title);

  function go(direction: number) {
    const next = (index + direction + stops.length) % stops.length;
    if (reduced) {
      setIndex(next);
      return;
    }
    const section = track.current;
    const viewport = stage.current;
    if (!section || !viewport) return;
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top +
        (section.offsetHeight - viewport.offsetHeight) * stops[next],
      behavior: "smooth",
    });
  }

  return (
    <section id="stack" ref={track} aria-labelledby="services-title">
      <div className="service-stage" ref={stage} data-lang={lang}>
        <motion.div className="build-scene" style={{ y: lift, opacity: opening }}>
          <motion.div className="build-light" style={{ scaleY: spread }}
            animate={{ color: accents[index] }} transition={{ duration: reduced ? 0 : 0.65, ease }}>
            <LightRibbon progress={progress} />
          </motion.div>
          <div className="build-top">
            <h2 id="services-title">{c.stack}</h2>
            <span>0{index + 1} / 04</span>
          </div>
          <div className="build-art" data-chapter={index}>
            <h3 aria-label={title}>
              <motion.span className="build-first" style={{ rotateX, opacity }}>
                <KineticPixelText>{first}</KineticPixelText>
              </motion.span>
              <motion.em className="build-second" style={{ x, opacity }}>
                <KineticPixelText>{second}</KineticPixelText>
              </motion.em>
            </h3>
            <motion.div className="build-object" aria-hidden
              data-loaded={liveModels && loaded} style={{ scale, opacity }}>
              <div className={`build-poster still-${index}`} />
              {liveModels && nearby && (
                <ServiceModels progress={progress} ready={ready} failed={failed} />
              )}
            </motion.div>
          </div>
          <div className="build-bottom">
            <div aria-live="polite">
              <motion.div key={index} initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }}>
                <small>{tech[index]}</small>
                <p>{notes[lang][index]}</p>
              </motion.div>
            </div>
            <div className="build-controls">
              <button aria-label={studio[lang].prev} onClick={() => go(-1)}><ArrowLeft /></button>
              <button aria-label={studio[lang].next} onClick={() => go(1)}><ArrowRight /></button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

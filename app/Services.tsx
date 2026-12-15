"use client";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useMotionValue,
  useReducedMotion,
  type MotionStyle,
} from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  Component,
  type ReactNode,
} from "react";
import { copy, studio, type Language } from "./content";
import { KineticPixelText } from "./KineticPixelText";

const tech = [
  "HTML5　/　CSS3",
  "React　/　TypeScript",
  "JavaScript　/　useReducer",
  "React　/　Tailwind CSS",
];
const ease = [0.22, 0.76, 0.23, 1] as const;

const loadModels = () => import("./ServiceModels");
const Models = lazy(loadModels);
class ModelGuard extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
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

export function Capabilities({
  lang,
  models,
}: {
  lang: Language;
  models: boolean;
}) {
  const track = useRef<HTMLElement>(null),
    stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const nearby = useInView(track, { margin: "2200px", once: true });
  useEffect(() => {
    if (!models || nearby) return;
    // The nearby check still starts the renderer immediately for direct links.
    // On the homepage, give the intro and hero assets first use of the network.
    let idle: number | undefined;
    const warm = () => {
      void loadModels().catch(() => {});
    };
    const delay = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function")
        idle = window.requestIdleCallback(warm, { timeout: 1200 });
      else warm();
    }, 2200);
    return () => {
      window.clearTimeout(delay);
      if (idle !== undefined) window.cancelIdleCallback(idle);
    };
  }, [models, nearby]);
  const [loaded, setLoaded] = useState(false);
  const ready = useCallback(() => setLoaded(true), []);
  const failed = useCallback(() => setLoaded(false), []);
  const [index, setIndex] = useState(0);
  const c = copy[lang];
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });
  const manual = useMotionValue(0);
  // The film holds at each chapter while the object continues its turn.
  const reel = useTransform(
    scrollYProgress,
    [0, 0.16, 0.34, 0.41, 0.59, 0.66, 0.84, 1],
    [0, 0, 1, 1, 2, 2, 3, 3],
  );
  const position = reduced ? manual : reel;
  useMotionValueEvent(position, "change", (v) => setIndex(Math.round(v)));
  const shift = useTransform(position, (v) => -v * 100 + "%");
  const tilt = useTransform(
    scrollYProgress,
    (value) => `${Math.sin(value * Math.PI * 8) * 26}deg`,
  );
  const pitch = useTransform(
    scrollYProgress,
    (value) => `${Math.sin(value * Math.PI * 4) * 8}deg`,
  );
  function go(step: number) {
    const next = (step + 4) % 4;
    if (reduced) {
      manual.set(next);
      setIndex(next);
      return;
    }
    const el = track.current!;
    window.scrollTo({
      top:
        window.scrollY +
        el.getBoundingClientRect().top +
        (el.offsetHeight - innerHeight) * ((next + 0.5) / 4),
      behavior: "smooth",
    });
  }
  return (
    <section id="stack" ref={track} aria-label={c.stack}>
      <div className="service-stage" ref={stage} data-lang={lang}>
        <div className="service-top">
          <h2>{c.stack}</h2>
          <span>0{index + 1}　/　04</span>
        </div>
        <div className="film-window" aria-hidden>
          <div className="film-angle" data-loaded={models && loaded}>
            <motion.div className="film-track" style={{ y: shift }}>
              {[-1, 0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="film-slot"
                  style={{ top: i * 100 + "%" }}
                  data-current={i === index}
                >
                  <motion.div
                    className={"film-frame still-" + ((i + 4) % 4)}
                    style={
                      {
                        "--preview-turn": tilt,
                        "--preview-pitch": pitch,
                      } as MotionStyle
                    }
                  />
                </div>
              ))}
            </motion.div>
            {models && nearby && (
              <div className="film-models">
                <ModelGuard>
                  <Suspense fallback={null}>
                    <Models
                      position={reel}
                      progress={scrollYProgress}
                      ready={ready}
                      failed={failed}
                    />
                  </Suspense>
                </ModelGuard>
              </div>
            )}
          </div>
        </div>
        <div className="service-title" aria-live="polite">
          <small>{tech[index]}</small>
          <h3 key={lang + index} aria-label={c.services[index]}>
            <KineticPixelText trailArea={stage}>
              {(split) =>
                c.services[index].split(" ").map((word, i) => (
                  <span key={word} className="service-line">
                    <motion.span
                      initial={reduced ? false : { y: "85%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.46, delay: i * 0.04, ease }}
                    >
                      {split(word)}
                    </motion.span>
                  </span>
                ))
              }
            </KineticPixelText>
          </h3>
          <motion.p
            key={index}
            initial={reduced ? false : { opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {notes[lang][index]}
          </motion.p>
        </div>
        <div className="service-rail">
          <button aria-label={studio[lang].prev} onClick={() => go(index - 1)}>
            <ArrowLeft />
          </button>
          <button aria-label={studio[lang].next} onClick={() => go(index + 1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

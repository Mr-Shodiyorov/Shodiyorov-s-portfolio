"use client";
import { useRef, useLayoutEffect, useState, useSyncExternalStore } from "react";
import { useInView } from "motion/react";
import { copy, type Language } from "./content";
import { Alpine, Machine, Shop } from "./BuildDemos";
import { PaddleGame } from "./PaddleGame";
import { exhibition } from "./exhibition";
const tech = [
  "HTML5　/　CSS3",
  "React　/　TypeScript",
  "JavaScript　/　useReducer",
  "React　/　Tailwind CSS",
];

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

const preference = "(prefers-reduced-motion: reduce)";
function subscribe(fn: () => void) {
  const m = matchMedia(preference);
  m.addEventListener("change", fn);
  return () => m.removeEventListener("change", fn);
}
function Letters({ text }: { text: string }) {
  return (
    <>
      {Array.from(text, (letter, k) => (
        <b key={k}>{letter}</b>
      ))}
    </>
  );
}
function Label({ lang, i }: { lang: Language; i: number }) {
  const title =
    lang === "en" && i === 3 ? "Online stores" : copy[lang].services[i];
  const cut = title.search(/[ ‑-]/);
  return (
    <div className={"wall wall-" + i}>
      <h3 aria-label={title}>
        <span>
          <Letters text={title.slice(0, cut + Number(title[cut] !== " "))} />
        </span>{" "}
        <em>
          <Letters text={title.slice(cut + 1)} />
        </em>
      </h3>
      <div className="caption">
        <p>{notes[lang][i]}</p>
        <span>{tech[i]}</span>
      </div>
    </div>
  );
}
function Opening({ lang }: { lang: Language }) {
  const c = copy[lang].stack.toUpperCase();
  const split = c.lastIndexOf(" ");
  return (
    <h2
      className="film-title"
      id="services-title"
      aria-label={copy[lang].stack}
    >
      {[c.slice(0, split), c.slice(split + 1)].map((word, j) => (
        <span key={j}>
          {Array.from(word, (ch, i) => (
            <b key={i} data-gap={ch === " " ? true : undefined}>
              {ch === " " ? "\u00a0" : ch}
            </b>
          ))}
          {j === 1 && (
            <i className="rosette">
              {Array.from({ length: 8 }, (_, i) => (
                <u key={i} style={{ rotate: i * 22.5 + "deg" }} />
              ))}
            </i>
          )}
        </span>
      ))}
    </h2>
  );
}
export function Capabilities({ lang }: { lang: Language }) {
  const root = useRef<HTMLElement>(null);
  const game = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(
    subscribe,
    () => matchMedia(preference).matches,
    () => false,
  );
  const playing = useInView(game);
  const [scene, setScene] = useState(-1);
  useLayoutEffect(() => {
    if (!reduced) return exhibition(root.current!, setScene);
  }, [lang, reduced]);
  const gameDemo = (
    <div ref={game} className="arena" inert={!reduced && scene !== 2}>
      <PaddleGame
        active={playing && (reduced || scene === 2)}
        lang={lang}
        reduced={reduced}
      />
    </div>
  );
  const heading = <Opening lang={lang} />;
  return (
    <section
      id="stack"
      className="exhibition"
      data-lang={lang}
      data-static={reduced}
      data-scene={scene}
      ref={root}
      aria-labelledby="services-title"
    >
      {reduced ? (
        <>
          {heading}
          {[
            <Alpine key="alp" lang={lang} />,
            <Machine key="ins" lang={lang} reduced />,
            gameDemo,
            <Shop key="shop" lang={lang} reduced />,
          ].map((demo, i) => (
            <article key={i}>
              <Label lang={lang} i={i} />
              {demo}
            </article>
          ))}
        </>
      ) : (
        <div className="film-stage">
          <div className="aperture">
            <div className="summit-backdrop" aria-hidden />
            <div className="film-wash" aria-hidden />
            <canvas className="contour-stage" aria-hidden />
            <div className="shutter" aria-hidden>
              {Array.from({ length: 16 }, (_, i) => (
                <i
                  key={i}
                  style={{ backgroundPosition: (100 * i) / 15 + "% center" }}
                />
              ))}
            </div>
            {heading}
            <div className="registration" aria-hidden>
              <span>{copy[lang].stack}</span>
              <i />
              <span>0{Math.max(0, scene) + 1}　/　04</span>
            </div>
            {[0, 1, 2, 3].map((i) => (
              <Label key={i} i={i} lang={lang} />
            ))}
            <div className="gauge" aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="camera">
              <div className="rig" inert={scene !== 1}>
                <Machine lang={lang} reduced={false} />
              </div>
              {gameDemo}
              <div className="fragments" aria-hidden>
                {Array.from({ length: 12 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            </div>
            <div className="shop-zone" inert={scene !== 3}>
              <Shop lang={lang} reduced={false} />
            </div>
          </div>
          <div className="film-rule" />
        </div>
      )}
    </section>
  );
}

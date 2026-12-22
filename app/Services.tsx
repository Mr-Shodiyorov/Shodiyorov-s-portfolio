"use client";
import { lazy, Suspense, useRef, useLayoutEffect, useState, useSyncExternalStore } from "react";
import { useInView } from "motion/react";
import { copy, type Language } from "./content";
import { Alpine, type DemoProps } from "./BuildDemos";

import { exhibition } from "./exhibition";
const demos = [
  lazy(() => import("./BeatMachine")),
  lazy(() => import("./NightRun")),
  lazy(() => import("./WaveShop")),
];
const tech = ["HTML5　/　CSS3", "React　/　TypeScript", "TypeScript　/　Canvas", "React　/　Motion"];

const notes = {
  en: [
    "Layouts that adapt from a phone to a widescreen display.",
    "Draw a beat on the pads. Press play to hear your loop.",
    "Jump the rooftop vents. Tap or press Space to play.",
    "Pick a finish. Add your headphones to the bag.",
  ],
  uz: [
    "Telefondan keng monitorgacha moslashadigan maketlar.",
    "Padlarda ritm yarating. Tinglash uchun ijroni boshlang.",
    "To‘siqlardan sakrang. Ekranga teging yoki probelni bosing.",
    "Rang tanlang va quloqchinni savatga qo‘shing.",
  ],
  ru: [
    "Макеты для любых экранов, от телефона до широкого монитора.",
    "Соберите ритм на пэдах и нажмите «Пуск».",
    "Перепрыгивайте препятствия касанием или пробелом.",
    "Выберите цвет и добавьте наушники в корзину.",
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
  const title = lang === "en" && i === 3 ? "Online stores" : copy[lang].services[i];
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
    <h2 className="film-title" id="services-title" aria-label={copy[lang].stack}>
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

  const reduced = useSyncExternalStore(
    subscribe,
    () => matchMedia(preference).matches,
    () => false,
  );

  const [scene, setScene] = useState(-1);
  useLayoutEffect(() => {
    if (!reduced) return exhibition(root.current!, setScene);
  }, [lang, reduced]);
  const demo = (i: number) => (
    <Demo key={i} lang={lang} i={i} reduced={reduced} active={reduced || scene === i} />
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
          {[<Alpine key="alp" lang={lang} />, demo(1), demo(2), demo(3)].map((demo, i) => (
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

            <canvas className="contour-stage" aria-hidden />
            <div className="shutter" aria-hidden>
              {Array.from({ length: 16 }, (_, i) => (
                <i key={i} style={{ backgroundPosition: (100 * i) / 15 + "% center" }} />
              ))}
            </div>
            {demo(2)}
            <div className="moon-wipe" aria-hidden />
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
              <div className="rig">
                {[0, 1, 2].map((i) => (
                  <div className="plane" key={i}>
                    <div className="pane">
                      <div className="facade" style={{ left: -100 * i + "%" }}>
                        <Alpine lang={lang} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {demo(1)}
            {demo(3)}
          </div>
          <div className="film-rule" />
        </div>
      )}
    </section>
  );
}

function Demo({ i, lang, reduced, active }: DemoProps & { i: number }) {
  const node = useRef<HTMLDivElement>(null);
  const loaded = useInView(node, { once: true, margin: "400px" });
  const visible = useInView(node);
  const Content = demos[i - 1];
  return (
    <div ref={node} className={["", "beat-stage", "run-stage", "wave-stage"][i]} inert={!active}>
      {loaded && (
        <Suspense fallback={null}>
          <Content lang={lang} reduced={reduced} active={active && visible} />
        </Suspense>
      )}
    </div>
  );
}

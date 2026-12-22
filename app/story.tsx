"use client";
import { KineticPixelText } from "./KineticPixelText";
import {
  motion,
  animate,
  useScroll,
  useInView,
  useTransform,
  useReducedMotion,
  type MotionStyle,
} from "motion/react";
import { useRef, useEffect, useState } from "react";
import { ArrowUpRight, Disc3, RotateCw } from "lucide-react";
import { languages, copy, Language, spotify, studio } from "./content";

import {
  siHtml5,
  siCss,
  siJavascript,
  siReact,
  siTypescript,
  siGithub,
  siSpotify,
} from "simple-icons";
import { Surface, Roll } from "./kinetic";

const hints = {
  en: [
    "Semantic page structure",
    "Responsive layouts",
    "Interaction logic",
    "Reusable components",
    "Typed data",
    "Version control",
  ],
  uz: [
    "Semantik tuzilma",
    "Moslashuvchan dizayn",
    "Interaktiv mantiq",
    "Qayta ishlatiladigan komponentlar",
    "Ma’lumot turlari",
    "Versiya nazorati",
  ],
  ru: [
    "Семантическая разметка",
    "Адаптивная вёрстка",
    "Логика взаимодействия",
    "Компоненты интерфейса",
    "Типизация данных",
    "Контроль версий",
  ],
};
function Stat({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLElement>(null),
    seen = useInView(ref, { once: true }),
    reduced = useReducedMotion();
  useEffect(() => {
    if (!seen || reduced) return;
    const control = animate(0, value, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.floor(v) + "+";
      },
    });
    return () => control.stop();
  }, [seen, reduced, value]);
  return (
    <div>
      <strong ref={ref}>{value}+</strong>
      {label}
    </div>
  );
}
const sides = {
  en: ["Side A", "Side B", "Flip record"],
  uz: ["A tomon", "B tomon", "Plastinkani aylantirish"],
  ru: ["Сторона А", "Сторона Б", "Перевернуть пластинку"],
};
export function AboutPaperEdge({ exit = false }: { exit?: boolean }) {
  const paper = useRef<HTMLDivElement>(null);
  const { scrollYProgress: paperProgress } = useScroll({
    target: paper,
    offset: ["start end", "end 48%"],
  });
  const sweep = useTransform(paperProgress, (value) =>
    exit ? 1 - value : value,
  );
  const left = useTransform(sweep, [0, 1], ["78%", "26%"]);
  const right = useTransform(sweep, [0, 1], ["36%", "0%"]);
  const grooveX = useTransform(sweep, [0, 1], ["12%", "0%"]);
  return (
    <div
      className="about-leadin"
      data-exit={exit}
      ref={paper}
      aria-hidden="true"
    >
      <motion.div
        className="about-leadin-edge"
        style={{ "--paper-left": left, "--paper-right": right } as MotionStyle}
      >
        <motion.div className="about-leadin-grooves" style={{ x: grooveX }} />
      </motion.div>
    </div>
  );
}
export function Story({ lang }: { lang: Language }) {
  const [back, flip] = useState(false);
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion(),
    visible = useInView(section);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress: arrival } = useScroll({
    target: section,
    offset: ["start 94%", "start 48%"],
  });
  const titleY = useTransform(arrival, [0, 1], ["42%", "0%"]);
  const titleOpacity = useTransform(arrival, [0, 0.25, 1], [0, 0.3, 1]);
  const rotation = useTransform(scrollYProgress, [0, 0.5, 1], [-13, -5, 3]);
  const discX = useTransform(
    scrollYProgress,
    [0, 0.46, 1],
    ["0%", "39%", "47%"],
  );
  const t = languages[lang],
    c = copy[lang],
    bio = t.about.description.split("<br />");
  const [a, b, label] = sides[lang];
  return (
    <section
      id="about"
      className="album"
      ref={section}
      data-flipped={back}
      data-visible={visible}
    >
      <div className="album-head">
        <motion.h2
          className="album-heading"
          style={{ y: titleY, opacity: titleOpacity }}
        >
          <KineticPixelText>{c.nav[1]}</KineticPixelText>
        </motion.h2>
        <div className="album-switch">
          {[a, b].map((name, i) => (
            <button
              key={i}
              aria-pressed={back === !!i}
              onClick={() => flip(!!i)}
            >
              {name}　{i ? "Spotify" : c.nav[1]}
            </button>
          ))}
        </div>
      </div>
      <div className="album-spread">
        <figure>
          <motion.button
            className="sleeve"
            aria-label={label}
            aria-pressed={back}
            onClick={() => flip((v) => !v)}
            style={{ rotate: reduced ? -4 : rotation }}
          >
            <motion.span
              className="record-track"
              style={{ x: reduced ? "39%" : discX }}
              aria-hidden
            >
              <span className="lp">
                <span className="grooves">
                  <span>Sh.</span>
                </span>
              </span>
            </motion.span>
            <motion.span
              className="jacket"
              animate={{ rotateY: back ? 180 : 0 }}
              transition={{
                duration: reduced ? 0 : 0.84,
                ease: [0.6, 0, 0.17, 1],
              }}
            >
              <span className="cover-art">
                <img
                  src="/images/portrait-medium.webp"
                  srcSet="/images/portrait-small.webp 440w, /images/portrait-medium.webp 760w, /images/portrait.webp 1120w"
                  sizes="(max-width: 820px) 60vw, 35vw"
                  alt="Shodmuhammad Shodiyorov"
                  width="760"
                  height="1013"
                  loading="lazy"
                />
                <span className="cover-stamp">Sh.</span>
                <span className="album-print">SHODIYOROV</span>
              </span>
              <span className="back-art" aria-hidden>
                <span>{studio[lang].fuel}</span>
                <span className="sound-print">
                  {Array.from({ length: 56 }, (_, i) => (
                    <i
                      key={i}
                      style={{
                        height: 12 + ((i * 37) % 83) + "%",
                        animationDelay: -(i % 11) * 0.13 + "s",
                      }}
                    />
                  ))}
                </span>
                <span>
                  SH. — 02 <Disc3 />
                </span>
              </span>
            </motion.span>
          </motion.button>
          <figcaption>
            <button onClick={() => flip((v) => !v)}>
              <RotateCw size={16} />
              {label}
            </button>
            <span aria-hidden />
          </figcaption>
        </figure>
        <motion.div
          className="liner"
          key={String(back)}
          initial={reduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="press-info">
            <span>{back ? b : a}</span>
            <span>{back ? "Spotify" : c.time + " / UZ"}</span>
          </div>
          {back ? (
            <>
              <h3>
                <KineticPixelText>{t.music.title}</KineticPixelText>
              </h3>
              <p>{t.music.text}</p>
              <a
                href={spotify}
                className="listen"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="26"
                  height="26"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d={siSpotify.path} />
                </svg>
                <Roll>{t.music.button}</Roll>
                <ArrowUpRight />
              </a>
            </>
          ) : (
            <>
              <h3>
                <KineticPixelText>{bio[0].trim()}</KineticPixelText>
              </h3>
              <p>
                {bio[1]} {bio[2]} {bio[3]}{" "}
                <a href="https://school.pdp.uz/">
                  <Roll>PDP School ↗</Roll>
                </a>
              </p>
              <div className="album-stats">
                {[
                  t.about.stats.experience,
                  t.about.stats.projects,
                  t.about.stats.clients,
                ].map((item, i) => (
                  <Stat key={item} value={[1, 10, 5][i]} label={item} />
                ))}
              </div>
              <h4>{t.SkillLang.title}</h4>
              <div className="tools">
                {Object.values(t.SkillLang.items).map((name, i) => (
                  <div className="toolbox" key={name}>
                    <Surface className="tool">
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        aria-hidden
                        fill={
                          [
                            "#ff7447",
                            "#aa84ff",
                            "#f7df1e",
                            "#61dafb",
                            "#519cff",
                            "#fff",
                          ][i]
                        }
                      >
                        <path
                          d={
                            [
                              siHtml5,
                              siCss,
                              siJavascript,
                              siReact,
                              siTypescript,
                              siGithub,
                            ][i].path
                          }
                        />
                      </svg>
                      {name}
                    </Surface>
                    <span>{hints[lang][i]}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import { useState, useRef, type RefObject } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowUpLeft } from "lucide-react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { KineticPixelText } from "./KineticPixelText";
import { Roll, useFine } from "./kinetic";
import { copy, projectNotes, studio, type Language } from "./content";
import projects from "./projects";

const details = { en: "View project", uz: "Loyihani ko‘rish", ru: "О проекте" };
const number = (v: number) => String(v).padStart(2, "0");
const ease = [0.2, 0.76, 0.2, 1] as const;

export function WorkGallery({
  lang,
  select,
  area,
}: {
  lang: Language;
  select: (id: number) => void;
  area: RefObject<HTMLElement | null>;
}) {
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 1 });
  const fine = useFine(),
    reduced = useReducedMotion();
  const project = projects[index];
  const rx = useSpring(0, { stiffness: 140, damping: 23 }),
    ry = useSpring(0, { stiffness: 140, damping: 23 });
  const start = useRef<number | null>(null);
  const swiped = useRef(false);
  function step(delta: number) {
    if (!delta) return;
    setSlide((prev) => ({
      index: (prev.index + delta + projects.length) % projects.length,
      direction: Math.sign(delta),
    }));
  }
  const open = () => select(project.id);
  return (
    <div
      className="folio"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="folio-bar" data-reveal>
        <a href="#works">
          <ArrowUpLeft size={17} />
          <Roll>{copy[lang].title}</Roll>
        </a>
        <div className="folio-controls">
          <button aria-label={studio[lang].prev} onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            {number(index + 1)} <em>/ {number(projects.length)}</em>
          </span>
          <button aria-label={studio[lang].next} onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="folio-scene">
        <div className="folio-copy" data-reveal>
          <motion.div
            key={project.id}
            initial={reduced ? false : { opacity: 0, y: 20 * direction }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease, duration: 0.46 }}
          >
            <div className="folio-tech">
              {project.tech.filter((t) => t !== "Netlify").join("　/　")}
            </div>
            <h2 aria-live="polite" aria-label={project.title}>
              <KineticPixelText trailArea={area}>
                {project.title}
              </KineticPixelText>
            </h2>
            <p>{projectNotes[lang][index]}</p>
          </motion.div>
          <button className="folio-detail" onClick={open}>
            <Roll>{details[lang]}</Roll>
            <ArrowUpRight size={20} />
          </button>
        </div>
        <div className="folio-art" data-reveal>
          <motion.button
            className="folio-image"
            aria-label={project.title}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
            onPointerDown={(e) => {
              swiped.current = false;
              start.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={
              fine
                ? (e) => {
                    if (e.pointerType !== "mouse" || start.current !== null)
                      return;
                    const box = e.currentTarget.getBoundingClientRect();
                    rx.set((0.5 - (e.clientY - box.top) / box.height) * 7);
                    ry.set(((e.clientX - box.left) / box.width - 0.5) * 10);
                  }
                : undefined
            }
            onPointerLeave={() => {
              rx.set(0);
              ry.set(0);
            }}
            onPointerCancel={() => {
              start.current = null;
            }}
            onPointerUp={(e) => {
              if (start.current !== null) {
                const dx = e.clientX - start.current;
                start.current = null;
                if (Math.abs(dx) > 40) {
                  swiped.current = true;
                  step(dx < 0 ? 1 : -1);
                }
              }
            }}
            onClick={(e) => {
              if (!swiped.current || e.detail === 0) open();
            }}
          >
            {projects.map((item, i) => (
              <motion.img
                key={item.id}
                src={item.image}
                decoding="async"
                draggable={false}
                alt=""
                initial={false}
                style={{ zIndex: i === index ? 1 : 0 }}
                animate={{
                  opacity: i === index ? 1 : 0,
                  x: i === index ? "0%" : i < index ? "-12%" : "12%",
                  scale: i === index ? 1 : 0.91,
                  rotate: i === index ? (i % 2 ? 2.8 : -3.5) : 0,
                }}
                transition={{ duration: reduced ? 0 : 0.56, ease }}
              />
            ))}
          </motion.button>
        </div>
      </div>
      <div className="folio-index" data-reveal>
        {projects.map((item, i) => (
          <button
            key={item.id}
            aria-label={item.title}
            aria-current={i === index ? "true" : undefined}
            onClick={() => step(i - index)}
          >
            <span>{number(i + 1)}</span>
            <b>{item.title}</b>
            {i === index && (
              <motion.i
                layoutId="folio-marker"
                transition={{ duration: reduced ? 0 : 0.4, ease }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

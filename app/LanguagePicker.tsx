"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Globe2, X } from "lucide-react";
import type { Language } from "./content";

const options = [
  { code: "en", label: "English", control: "Language" },
  { code: "uz", label: "O‘zbekcha", control: "Til" },
  { code: "ru", label: "Русский", control: "Язык" },
] as const;

export function LanguagePicker({
  lang,
  change,
}: {
  lang: Language;
  change: (value: Language) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<Array<HTMLButtonElement | null>>([]);
  const focusIndex = useRef(0);
  const id = useId();
  const reduced = useReducedMotion();
  const selected = options.findIndex(({ code }) => code === lang);

  // A different language commits once the black reveal covers the header.
  useLayoutEffect(() => {
    setOpen(false);
    if (root.current?.contains(document.activeElement))
      trigger.current?.focus();
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    items.current[focusIndex.current]?.focus();
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function show(index: number) {
    focusIndex.current = index;
    if (open) items.current[index]?.focus();
    setOpen(true);
  }
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div
      className="language-picker"
      data-open={open}
      ref={root}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        className="language"
        type="button"
        ref={trigger}
        aria-label={options[selected].control}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => (open ? close() : show(selected))}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          event.preventDefault();
          show(event.key === "ArrowDown" ? 0 : options.length - 1);
        }}
      >
        <span className="language-trigger-label">
          <Globe2 size={15} aria-hidden />
          <motion.span
            key={lang}
            initial={reduced ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {lang.toUpperCase()}
          </motion.span>
        </span>
        <X size={17} aria-hidden className="language-close-icon" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="language-menu"
            id={id}
            role="menu"
            aria-label={options[selected].control}
            initial={reduced ? false : { clipPath: "inset(0 0 0 100%)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 0 100%)" }}
            transition={{
              duration: reduced ? 0 : 0.28,
              ease: [0.2, 0.75, 0.25, 1],
            }}
            onKeyDown={(event) => {
              const index = items.current.findIndex(
                (item) => item === document.activeElement,
              );
              const last = options.length - 1;
              switch (event.key) {
                case "Escape":
                  close();
                  break;
                case "ArrowDown":
                  show(index === last ? 0 : index + 1);
                  break;
                case "ArrowUp":
                  show(index <= 0 ? last : index - 1);
                  break;
                case "Home":
                  show(0);
                  break;
                case "End":
                  show(last);
                  break;
                case "Tab":
                  setOpen(false);
                  return;
                default:
                  return;
              }
              event.preventDefault();
            }}
          >
            {options.map(({ code, label }, index) => (
              <motion.button
                key={code}
                className="language-option"
                type="button"
                role="menuitemradio"
                aria-label={label}
                title={label}
                aria-checked={code === lang}
                tabIndex={-1}
                ref={(element) => {
                  items.current[index] = element;
                }}
                initial={reduced ? false : { opacity: 0, x: 9 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.23,
                  delay: reduced
                    ? 0
                    : 0.065 + (options.length - 1 - index) * 0.037,
                }}
                onClick={() => {
                  if (code === lang) close();
                  else change(code);
                }}
              >
                <span aria-hidden>{code.toUpperCase()}</span>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function LanguageReveal({
  target,
  current,
  apply,
  finish,
}: {
  target: Language;
  current: Language;
  apply: (value: Language) => void;
  finish: () => void;
}) {
  const covered = target === current;
  const name = options.find(({ code }) => code === target)?.label ?? "";
  const lastBand = 5;

  return (
    <div className="language-reveal" aria-hidden>
      <div className="work-bands">
        {Array.from({ length: lastBand + 1 }, (_, index) => (
          <motion.div
            key={index}
            className="work-band"
            initial={{ x: "-101%" }}
            animate={{ x: covered ? "101%" : "0%" }}
            transition={{
              duration: covered ? 0.34 : 0.31,
              delay: index * 0.024 + (covered ? 0.23 : 0),
              ease: [0.65, 0, 0.22, 1],
            }}
            onAnimationComplete={
              index === lastBand
                ? () => {
                    if (covered) finish();
                    else apply(target);
                  }
                : undefined
            }
          />
        ))}
      </div>
      <div className="work-type language-reveal-title" lang={target}>
        {Array.from(name).map((letter, index) => (
          <motion.span
            key={index}
            initial={{ y: "115%" }}
            animate={{ y: ["115%", "0%", "0%", "-115%"] }}
            transition={{
              times: [0, 0.36, 0.63, 1],
              delay: 0.22 + index * 0.016,
              duration: 0.59,
              ease: [0.65, 0, 0.22, 1],
            }}
          >
            {letter}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

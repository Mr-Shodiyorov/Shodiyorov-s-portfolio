"use client";

import { useCallback, type RefObject } from "react";
import { copy, type Language } from "./content";
import { Pix } from "./Pix";
import projects from "./projects";

export function WorkReveal({
  target,
  lang,
  finish,
}: {
  target: RefObject<HTMLElement | null>;
  lang: Language;
  finish: () => void;
}) {
  const prepare = useCallback(() => target.current, [target]);
  return (
    <Pix
      title={lang === "en" ? "Work" : copy[lang].nav[0]}
      label={copy[lang].title}
      lang={lang}
      count={projects.length}
      prepare={prepare}
      finish={finish}
    />
  );
}

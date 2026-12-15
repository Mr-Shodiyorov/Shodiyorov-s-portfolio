"use client";
import { useLayoutEffect, useRef } from "react";

export function Pix({
  title,
  label,
  lang,
  prepare,
  finish,
  count,
}: {
  title: string;
  label: string;
  lang: string;
  prepare: () => HTMLElement | null | Promise<HTMLElement | null>;
  finish: () => void;
  count?: number;
}) {
  const cover = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const panel = cover.current!;
    const bands = Array.from(panel.querySelectorAll(".work-band"));
    const glyphs = Array.from(panel.querySelectorAll(".work-type > *"));
    const sync = () => window.dispatchEvent(new Event("portfolio:dialog"));
    sync();
    panel.showModal();
    let disposed = false;
    const animations: Animation[] = [];
    function play(
      el: Element,
      keyframes: Keyframe[],
      duration: number,
      delay = 0,
      easing = "cubic-bezier(.65,0,.18,1)",
    ) {
      const a = el.animate(keyframes, {
        duration,
        delay,
        easing,
        fill: "both",
      });
      animations.push(a);
      return a.finished.catch((error) => {
        if (!disposed) throw error;
      });
    }
    async function reveal() {
      // Only reposition the page once every strip covers its slice.
      const opening = bands.map((band, i) =>
        play(
          band,
          [
            { transform: "translate3d(-101%,0,0)" },
            { transform: "translate3d(0,0,0)" },
          ],
          360,
          i * 22,
        ),
      );
      const lettering = glyphs.map((glyph, i) =>
        play(
          glyph,
          [
            { transform: "translateY(115%)", offset: 0 },
            { transform: "translateY(0%)", offset: 0.38 },
            { transform: "translateY(0%)", offset: 0.66 },
            { transform: "translateY(-115%)", offset: 1 },
          ].map((frame) => ({ ...frame, easing: "cubic-bezier(.6,0,.2,1)" })),
          560,
          275 + i * 13,
          "linear",
        ),
      );
      await Promise.all(opening);
      if (disposed) return;
      const target = await prepare();
      if (disposed) return;
      target?.scrollIntoView({ behavior: "instant", block: "start" });
      sync();
      const rows = target?.querySelectorAll("[data-reveal]") ?? [];
      const entrance = Array.from(rows, (row, i) =>
        play(
          row,
          [
            { opacity: 0, translate: "-30px 0" },
            { opacity: 1, translate: "0 0" },
          ],
          310,
          290 + i * 32,
          "cubic-bezier(.18,.72,.25,1)",
        ),
      );
      const closing = bands.map((band, i) =>
        play(
          band,
          [
            { transform: "translate3d(0,0,0)" },
            { transform: "translate3d(101%,0,0)" },
          ],
          400,
          305 + i * 22,
        ),
      );
      await Promise.all([...lettering, ...entrance, ...closing]);
      if (disposed) return;
      panel.close();
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
      finish();
    }
    void reveal().catch((error) => {
      if (!disposed) {
        console.error(error);
        finish();
      }
    });
    return () => {
      disposed = true;
      animations.forEach((a) => a.cancel());
      panel.close();
      sync();
    };
  }, [prepare, finish]);
  return (
    <dialog
      className="work-reveal"
      data-lenis-prevent=""
      ref={cover}
      aria-label={label}
      onCancel={(e) => e.preventDefault()}
    >
      <div className="work-bands" aria-hidden>
        {Array.from({ length: 6 }, (_, i) => (
          <div className="work-band" key={i} />
        ))}
      </div>
      <div
        className="work-type"
        data-lang={lang}
        aria-hidden
        style={
          count == null
            ? { fontSize: `min(${Math.min(24, 152 / title.length)}vw, 38svh)` }
            : undefined
        }
      >
        {Array.from(title).map((letter, index) => (
          <span key={index}>{letter === " " ? "\u00a0" : letter}</span>
        ))}
        {count != null && <sup>({String(count).padStart(2, "0")})</sup>}
      </div>
    </dialog>
  );
}

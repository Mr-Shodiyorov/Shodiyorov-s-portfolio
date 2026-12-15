"use client";

import { useEffect, useRef, useState } from "react";
import { Signature } from "./kinetic";
import "./loader.css";

export function Loader() {
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const mark = useRef<HTMLDivElement>(null);
  const streak = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => setDone(true);
    if (reduced.matches) {
      finish();
      return;
    }
    setReady(true);
    let flight: Animation | undefined;
    let trail: Animation | undefined;
    const launch = window.setTimeout(() => {
      const carrier = mark.current;
      const origin = carrier?.querySelector("svg")?.getBoundingClientRect();
      const target = document
        .querySelector(".logo .signature svg")
        ?.getBoundingClientRect();
      if (!carrier || !origin || !target || !origin.width || !target.width)
        return;
      const x = target.left + target.width / 2 - origin.left - origin.width / 2;
      const y = target.top + target.height / 2 - origin.top - origin.height / 2;
      const scale = target.width / origin.width;
      flight = carrier.animate(
        [
          {
            transform: "translate(0, 0) scale(1)",
            offset: 0,
            easing: "cubic-bezier(.55,0,.7,.52)",
          },
          {
            transform: `translate(${x * 0.68}px, ${y * 0.82}px) scale(${scale * 1.31}) rotate(-9deg)`,
            offset: 0.59,
            easing: "cubic-bezier(.15,.6,.24,1)",
          },
          {
            transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(0deg)`,
            offset: 1,
          },
        ],
        { duration: 760, fill: "forwards" },
      );

      if (streak.current) {
        const angle = Math.atan2(y, x);
        streak.current.style.width = Math.hypot(x, y) + "px";
        streak.current.style.rotate = angle + "rad";
        trail = streak.current.animate(
          [
            { opacity: 0, transform: "scaleX(.05)" },
            { opacity: 0.64, transform: "scaleX(.58)", offset: 0.43 },
            { opacity: 0.1, transform: "scaleX(1)", offset: 0.86 },
            { opacity: 0, transform: "scaleX(1)" },
          ],
          { duration: 760, fill: "both" },
        );
      }
    }, 1250);
    const timer = window.setTimeout(finish, 2190);
    reduced.addEventListener("change", finish);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(launch);
      flight?.cancel();
      trail?.cancel();
      reduced.removeEventListener("change", finish);
    };
  }, []);

  if (done) return null;
  return (
    <div className="intro-diagonal" data-ready={ready} aria-hidden>
      <div className="intro-curtain" />
      <div className="intro-curtain intro-curtain-bottom" />
      <div className="intro-guide">
        <div className="intro-guide-lines">
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="intro-flight-trail" ref={streak} />
      <div className="intro-signature" ref={mark}>
        <Signature loader />
      </div>
      <div className="intro-registration">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

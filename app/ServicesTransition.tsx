"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

function Letter({
  letter,
  order,
  progress,
}: {
  letter: string;
  order: number;
  progress: MotionValue<number>;
}) {
  const delay = order * 0.13;
  const y = useTransform(
    progress,
    [0.12 + delay, 0.34 + delay, 0.57 + delay, 0.77 + delay],
    ["117%", "0%", "0%", "-117%"],
  );
  return <motion.span style={{ y }}>{letter}</motion.span>;
}

function Band({
  index,
  progress,
}: {
  index: number;
  progress: MotionValue<number>;
}) {
  const delay = index * 0.032;
  const x = useTransform(
    progress,
    [delay, delay + 0.29, 0.69 + delay, 0.84 + delay],
    ["-101%", "0%", "0%", "101%"],
  );
  return <motion.div className="work-band" style={{ x }} />;
}

export function ServicesTransition({
  forwardTitle,
  backwardTitle,
}: {
  forwardTitle: string;
  backwardTitle: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start end", "end end"],
  });
  const [backward, setBackward] = useState(false);
  const direction = useRef({ backward: false, edge: 0 });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const current = direction.current;
    const distance = progress - current.edge;
    if (current.backward ? distance <= 0 : distance >= 0) {
      current.edge = progress;
    } else if (Math.abs(distance) >= 0.004) {
      current.edge = progress;
      current.backward = !current.backward;
      setBackward(current.backward);
    }
  });
  const title = backward ? backwardTitle : forwardTitle;
  const words = title.split(" ");
  const length = words.join("").length;

  return (
    <div className="services-transition" ref={track} aria-hidden="true">
      <div className="services-transition-stage">
        <div className="work-bands">
          {Array.from({ length: 6 }, (_, index) => (
            <Band key={index} index={index} progress={scrollYProgress} />
          ))}
        </div>
        <div className="services-transition-type" key={title}>
          {words.map((word, wordIndex) => {
            const offset = words.slice(0, wordIndex).join("").length;
            return (
              <span className="services-transition-word" key={wordIndex}>
                {Array.from(word).map((letter, index) => (
                  <Letter
                    key={index}
                    letter={letter}
                    order={(offset + index) / Math.max(1, length - 1)}
                    progress={scrollYProgress}
                  />
                ))}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

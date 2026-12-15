"use client";
import { useId, useSyncExternalStore, ReactNode, PointerEvent } from "react";
import {
  motion,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from "motion/react";

const query =
  "(pointer: fine) and (hover: hover) and (min-width: 901px) and (prefers-reduced-motion: no-preference)";
function subscribe(callback: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
export function useFine() {
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );
}
const spring = { stiffness: 380, damping: 31, mass: 0.62 };
export function Roll({
  children,
  alternate,
}: {
  children: ReactNode;
  alternate?: ReactNode;
}) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{alternate ?? children}</span>
    </span>
  );
}
const signaturePaths = [
  "M32 10 C25 1 5 4 7 15 C9 23 31 18 29 29 C27 41 8 43 4 33",
  "M47 5 L36 39 M40 26 C48 12 63 14 59 26 L55 39",
];

export function Signature({
  compact = false,
  loader = false,
}: {
  compact?: boolean;
  loader?: boolean;
}) {
  const shine = useId();
  const fine = useFine(),
    reduced = useReducedMotion();
  const x = useSpring(0, spring),
    y = useSpring(0, spring);
  return (
    <motion.span
      layout="position"
      className="signature"
      style={{ x, y }}
      animate={{ scale: compact ? 0.78 : 1 }}
      whileHover={fine ? { rotate: -5 } : undefined}
      onPointerMove={
        fine
          ? (e) => {
              const r = e.currentTarget.getBoundingClientRect();
              x.set((e.clientX - r.left - r.width / 2) * 0.19);
              y.set((e.clientY - r.top - r.height / 2) * 0.19);
            }
          : undefined
      }
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      aria-hidden
    >
      <svg
        viewBox="0 0 72 46"
        fill="none"
        stroke="currentColor"
        strokeWidth="5.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {signaturePaths.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            initial={reduced || !loader ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              delay: 0.08 + i * 0.28,
              duration: 0.72,
            }}
          />
        ))}
        <motion.circle
          fill="var(--blue)"
          stroke="none"
          cx="67"
          cy="37"
          r="3.5"
          initial={reduced || !loader ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.85, type: "spring" }}
        />
        {!loader && (
          <>
            <defs>
              <clipPath id={shine}>
                <rect
                  className="signature-sweep"
                  x="-30"
                  y="-10"
                  width="22"
                  height="68"
                />
              </clipPath>
            </defs>
            <g className="signature-shine" clipPath={`url(#${shine})`}>
              {signaturePaths.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <circle className="signature-pulse" cx="67" cy="37" r="5" />
          </>
        )}
      </svg>
    </motion.span>
  );
}
export function Surface({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className: string;
  onClick?: () => void;
}) {
  const fine = useFine();
  const rx = useSpring(0, spring),
    ry = useSpring(0, spring),
    x = useMotionValue(0),
    y = useMotionValue(0);
  function track(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - rect.left,
      dy = e.clientY - rect.top;
    rx.set((0.5 - dy / rect.height) * 6);
    ry.set((dx / rect.width - 0.5) * 5);
    x.set(dx);
    y.set(dy);
  }
  function clear() {
    rx.set(0);
    ry.set(0);
  }
  const Tag = onClick ? motion.button : motion.article;
  return (
    <Tag
      className={"surface " + className}
      tabIndex={0}
      onClick={onClick}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
      onPointerEnter={fine ? track : undefined}
      onPointerMove={fine ? track : undefined}
      onPointerLeave={fine ? clear : undefined}
      onPointerCancel={fine ? clear : undefined}
    >
      <motion.span className="spot" aria-hidden style={{ x, y }} />
      {children}
    </Tag>
  );
}

"use client";
import { useRef, useState, type CSSProperties } from "react";
import { motion, useSpring, useTransform } from "motion/react";
import { MountainSnow, Menu, Plus, Minus, ShoppingBag } from "lucide-react";
import type { Language } from "./content";
export type DemoProps = { lang: Language; active: boolean; reduced: boolean };
const words = {
  en: [
    "Desktop",
    "Tablet",
    "Mobile",
    "Routes",
    "Journal",
    "Aperture",
    "Light",
    "Add to bag",
    "Remove",
    "Demo bag",
    "Edition",
  ],
  uz: [
    "Kompyuter",
    "Planshet",
    "Telefon",
    "Yo‘nalishlar",
    "Jurnal",
    "Diafragma",
    "Yorug‘lik",
    "Savatga qo‘shish",
    "Olib tashlash",
    "Sinov savati",
    "Nashr",
  ],
  ru: [
    "Компьютер",
    "Планшет",
    "Телефон",
    "Маршруты",
    "Журнал",
    "Диафрагма",
    "Свет",
    "В корзину",
    "Убрать",
    "Демо-корзина",
    "Серия",
  ],
};

export function Alpine({ lang }: { lang: Language }) {
  const t = words[lang];
  return (
    <div className="alpine" aria-hidden>
      <div className="alp-nav">
        <strong>
          <MountainSnow size={20} />
          Alpine
        </strong>
        <span>
          {t[3]}　　 {t[4]}
        </span>
        <Menu size={17} />
      </div>
      <div className="alp-view">
        <div className="alpine-flock">
          {[0, 1, 2].map((i) => (
            <svg key={i} viewBox="0 0 30 14">
              <path
                d="M15 12 Q10 2 0 2 Q11 1 15 8 Q19 1 30 2 Q20 2 15 12"
                fill="currentColor"
              />
            </svg>
          ))}
        </div>
        <b>Dolomiti</b>
        <span>46°31′ N　 12°03′ E</span>
      </div>
      <div className="alp-foot">
        <span>01　—　06</span>
        <span>Italia　 /　 3,343 m</span>
      </div>
    </div>
  );
}
const fins = Array.from({ length: 48 }, (_, i) => i * 7.5);
const names = {
  en: ["Frequency", "Power"],
  uz: ["Chastota", "Quvvat"],
  ru: ["Частота", "Питание"],
};

function Plane({
  i,
  lang,
  children,
}: {
  i: number;
  lang: Language;
  children: React.ReactNode;
}) {
  return (
    <div className="plane" data-panel={i}>
      <div className="pane">
        <div className="facade" style={{ left: -100 * i + "%" }}>
          <Alpine lang={lang} />
        </div>
      </div>
      {children}
    </div>
  );
}
export function Machine({
  lang,
  reduced,
}: {
  lang: Language;
  reduced: boolean;
}) {
  const [level, setLevel] = useState(60);
  const [dial, setDial] = useState(42);
  const [power, setPower] = useState(true);
  const spring = useSpring(60, { stiffness: 240, damping: 22 });
  const turn = useSpring(42, { stiffness: 180, damping: 17 });
  const rotation = useTransform(turn, [0, 100], [-135, 135]);
  const slide = useTransform(spring, (v) => v + "%");
  const spread = useTransform(() => 6 + spring.get() * 0.44);
  const rotor = useTransform(() => turn.get() * 1.8 + spring.get() * 0.35);
  const t = names[lang];
  return (
    <div className="instrument" data-power={power}>
      <div className="mechanism" aria-hidden>
        <motion.div
          className="calibration"
          style={{ rotate: reduced ? 0 : rotation }}
        >
          <i />
        </motion.div>
        <div className="orbit-track">
          <i />
          <i />
        </div>
        <motion.svg
          viewBox="-200 -200 400 400"
          style={{ rotate: reduced ? 0 : rotor }}
        >
          <defs>
            <linearGradient id="vanes" x1="0" y1="0" x2=".9" y2=".7">
              <stop stopColor="#cfe4ff" />
              <stop offset=".38" stopColor="#4579ff" />
              <stop offset="1" stopColor="#05228a" />
            </linearGradient>
          </defs>
          {fins.map((a) => (
            <g key={a} transform={"rotate(" + a + ")"}>
              <motion.path
                style={{
                  rotate: reduced ? 6 + level * 0.44 : spread,
                  transformOrigin: "50% 0%",
                }}
                d="M-4 -166 Q-87 -121 -6 1 Q24 -50 -4 -166"
                fill="url(#vanes)"
                stroke="#050817"
                strokeWidth=".85"
              />
            </g>
          ))}
        </motion.svg>
      </div>
      <Plane i={0} lang={lang}>
        <div className="part fader">
          <div className="rail">
            <motion.i style={{ left: reduced ? level + "%" : slide }} />
            <input
              type="range"
              aria-label={words[lang][5]}
              value={level}
              onChange={(e) => {
                const n = e.target.valueAsNumber;
                setLevel(n);
                spring.set(n);
              }}
            />
          </div>
          <div>
            {words[lang][5]}
            <output>{level}%</output>
          </div>
        </div>
      </Plane>
      <Plane i={1} lang={lang}>
        <div className="part dial">
          <motion.div
            className="knob"
            style={{ rotate: reduced ? dial * 2.7 - 135 : rotation }}
          />
          <input
            aria-label={t[0]}
            type="range"
            value={dial}
            onChange={(e) => {
              const n = e.target.valueAsNumber;
              setDial(n);
              turn.set(n);
            }}
          />
          <span>
            {t[0]}　{dial}
          </span>
        </div>
      </Plane>
      <Plane i={2} lang={lang}>
        <button
          className="part rocker"
          role="switch"
          aria-checked={power}
          aria-label={t[1]}
          onClick={() => {
            setPower(!power);
            spring.jump(level + 8);
            spring.set(level);
          }}
        >
          <span>
            <i>Ⅰ</i>
            <i>○</i>
          </span>
        </button>
      </Plane>
    </div>
  );
}
const designs = ["Fold", "Axis", "Echo"];
function Artwork({ i }: { i: number }) {
  return (
    <div className="art-sheet" data-print={i}>
      <strong>{designs[i]}</strong>
      <svg viewBox="0 0 200 200" aria-hidden>
        {Array.from({ length: 28 }, (_, k) => (
          <ellipse
            key={k}
            cx={i === 1 ? 34 + k * 4.8 : 100}
            cy={100}
            rx={i === 2 ? 92 - k * 3.15 : 26}
            ry={91}
            transform={
              "rotate(" +
              (i === 0 ? k * 6.43 : i === 2 ? k * 3 : 0) +
              " 100 100)"
            }
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
          />
        ))}
      </svg>
      <div>
        Sh.　 /　 Studio <span>0{i + 1}</span>
      </div>
    </div>
  );
}
export function Shop({ lang, reduced }: { lang: Language; reduced: boolean }) {
  const shop = useRef<HTMLDivElement>(null);
  const [parcel, send] = useState<{
    i: number;
    x: number;
    y: number;
    id: number;
  } | null>(null);
  const [edition, setEdition] = useState(1);
  const [cart, setCart] = useState([0, 0, 0]);
  const total = cart.reduce((a, b) => a + b, 0);
  const qty = cart[edition],
    t = words[lang];
  function change(d: number) {
    // Reuse the artwork itself for the print-to-bag handoff.
    if (d > 0 && !reduced && shop.current) {
      const source = shop.current
        .querySelectorAll(".print-position")
        [edition].getBoundingClientRect();
      const dest = shop.current
        .querySelector(".purchase > span > svg")!
        .getBoundingClientRect();
      send({
        i: edition,
        x: source.x + source.width / 2 - dest.x - dest.width / 2,
        y: source.y + source.height / 2 - dest.y - dest.height / 2,
        id: performance.now(),
      });
    }
    setCart((prev) =>
      prev.map((n, i) => (i === edition ? Math.max(0, n + d) : n)),
    );
  }
  return (
    <div className="editions" ref={shop}>
      <div className="collection" role="group" aria-label={t[10]}>
        {designs.map((name, i) => (
          <button
            key={name}
            aria-label={name}
            aria-pressed={edition === i}
            className="print"
            onClick={() => setEdition(i)}
          >
            <div className="print-position">
              {[0, 1, 2, 3].map((k) => (
                <div
                  className="pleat"
                  key={k}
                  style={{ "--row": k } as CSSProperties}
                  aria-hidden
                >
                  <Artwork i={i} />
                </div>
              ))}
            </div>
          </button>
        ))}
      </div>
      <div className="purchase">
        <span aria-live="polite">
          {parcel && (
            <motion.i
              className="paper-parcel"
              aria-hidden
              key={parcel.id}
              initial={{ x: parcel.x, y: parcel.y, opacity: 0, scale: 1 }}
              animate={{
                x: [parcel.x, parcel.x * 0.84, parcel.x * 0.35, 0, 0],
                y: [parcel.y, parcel.y - 28, parcel.y * 0.52, 0, 0],
                rotate: [0, 14, -15, 0, 0],
                rotateY: [0, 0, 60, 0, 0],
                scale: [1, 1.16, 0.65, 0.16, 0.01],
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{
                duration: 1.55,
                times: [0, 0.2, 0.62, 0.9, 1],
                ease: "easeInOut",
              }}
              onAnimationComplete={() =>
                send((current) => (current?.id === parcel.id ? null : current))
              }
            >
              <Artwork i={parcel.i} />
            </motion.i>
          )}
          <ShoppingBag size={16} aria-label={t[9]} />
          {total}　/　${total * 48}
        </span>
        {qty ? (
          <div>
            <button aria-label={t[8]} onClick={() => change(-1)}>
              <Minus size={17} />
            </button>
            <span>
              {designs[edition]} × {qty}
            </span>
            <button aria-label={t[7]} onClick={() => change(1)}>
              <Plus size={17} />
            </button>
          </div>
        ) : (
          <button className="play-action" onClick={() => change(1)}>
            {t[7]} · $48
          </button>
        )}
      </div>
    </div>
  );
}

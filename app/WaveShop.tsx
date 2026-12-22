import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, animate } from "motion/react";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import type { DemoProps } from "./BuildDemos";
const copy = {
  en: ["Cobalt", "Graphite", "Copper", "Add to bag", "Remove", "Bag", "Finish"],
  uz: ["Kobalt", "Grafit", "Mis", "Savatga", "Olib tashlash", "Savat", "Rang"],
  ru: ["Кобальт", "Графит", "Медь", "В корзину", "Убрать", "Корзина", "Цвет"],
};
const price = 249;
const flight = { duration: 0.56, ease: [0.2, 0.7, 0.22, 1] as const };
type Parcel = { x: number; y: number; color: number; id: number };
function Total({ value, instant }: { value: number; instant: boolean }) {
  const label = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = label.current!;
    if (instant) {
      el.textContent = String(value);
      return;
    }
    const anim = animate(Number(el.textContent), value, {
      ...flight,
      onUpdate: (n) => {
        el.textContent = String(Math.round(n));
      },
    });
    return () => anim.stop();
  }, [instant, value]);
  return (
    <span ref={label} aria-hidden>
      0
    </span>
  );
}
function Product({ color }: { color: number }) {
  return (
    <Image
      unoptimized
      src="/images/wave-headphones.webp"
      data-finish={color}
      alt=""
      width={1254}
      height={1254}
      draggable={false}
    />
  );
}
function Bag({
  parcel,
  total,
  label,
  instant,
}: {
  parcel: Parcel | null;
  total: number;
  label: string;
  instant: boolean;
}) {
  return (
    <div className="wave-bag" role="status" aria-label={label + " " + total + " $" + price * total}>
      <ShoppingBag size={19} />
      {total}　/　$
      <Total value={price * total} instant={instant} />
      {!instant && parcel && (
        <motion.i
          key={parcel.id}
          initial={{ x: parcel.x, y: parcel.y, scale: 1, opacity: 1 }}
          animate={{ x: 0, y: 0, scale: 0.12, rotate: 42, opacity: 0 }}
          transition={flight}
        >
          <Product color={parcel.color} />
        </motion.i>
      )}
    </div>
  );
}
function useCart(instant: boolean) {
  const [color, choose] = useState(0),
    [cart, set] = useState([0, 0, 0]);
  const [parcel, send] = useState<Parcel | null>(null);
  useEffect(() => {
    if (!parcel) return;
    const timer = setTimeout(() => send(null), instant ? 0 : flight.duration * 1000);
    return () => clearTimeout(timer);
  }, [parcel, instant]);
  const shop = useRef<HTMLDivElement>(null);
  function change(d: number) {
    if (d > 0 && !instant && shop.current) {
      const src = shop.current.querySelector(".wave-product")!.getBoundingClientRect();
      const dest = shop.current.querySelector(".wave-bag svg")!.getBoundingClientRect();
      send({
        color,
        x: src.x + src.width / 2 - dest.x - dest.width / 2,
        y: src.y + src.height / 2 - dest.y - dest.height / 2,
        id: performance.now(),
      });
    }
    set((prev) => prev.map((n, i) => (color === i ? Math.max(0, n + d) : n)));
  }
  return {
    color,
    choose,
    parcel,
    shop,
    change,
    qty: cart[color],
    total: cart.reduce((a, b) => a + b, 0),
  };
}
export default function WaveShop({ active, reduced, lang }: DemoProps) {
  const instant = !active || reduced,
    t = copy[lang];
  const { color, choose, parcel, shop, change, qty, total } = useCart(instant);
  return (
    <div className="wave-store" ref={shop}>
      <div className="wave-product">
        <Product color={color} />
      </div>
      <div className="wave-options">
        <div className="model">
          Wave 01 <span> / ${price}</span>
        </div>
        <div className="finishes" role="group" aria-label={t[6]}>
          {t.slice(0, 3).map((name, i) => (
            <button key={name} onClick={() => choose(i)} aria-label={name} aria-pressed={color === i}>
              <i />
            </button>
          ))}
          <span>{t[color]}</span>
        </div>
      </div>
      <div className="checkout">
        <Bag {...{ parcel, total, instant }} label={t[5]} />
        {qty ? (
          <div className="stepper">
            <button aria-label={t[4]} onClick={() => change(-1)}>
              <Minus />
            </button>
            {qty}
            <button aria-label={t[3]} onClick={() => change(1)}>
              <Plus />
            </button>
          </div>
        ) : (
          <button className="add-wave" onClick={() => change(1)}>
            {t[3]} <Plus size={17} />
          </button>
        )}
      </div>
    </div>
  );
}

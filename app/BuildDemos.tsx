"use client";
import { MountainSnow, Menu } from "lucide-react";
import type { Language } from "./content";
export type DemoProps = { lang: Language; active: boolean; reduced: boolean };
const words = { en: ["Routes", "Journal"], uz: ["Yo‘nalishlar", "Jurnal"], ru: ["Маршруты", "Журнал"] };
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
          {t[0]}　　 {t[1]}
        </span>
        <Menu size={17} />
      </div>
      <div className="alp-view">
        <div className="alpine-flock">
          {[0, 1, 2].map((i) => (
            <svg key={i} viewBox="0 0 30 14">
              <path d="M15 12 Q10 2 0 2 Q11 1 15 8 Q19 1 30 2 Q20 2 15 12" fill="currentColor" />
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

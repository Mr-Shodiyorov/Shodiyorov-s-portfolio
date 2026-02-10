import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./Music.css";
import { useTranslation } from "react-i18next";

export default function Music() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  // Section ko‘rinishda bo‘lsa, animatsiyani yoqamiz
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.25 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const allowMotion = isInView && !shouldReduceMotion;

  // waveBars + durations bir marta yaratiladi (renderda o‘zgarmaydi)
  const waveBars = useMemo(() => Array.from({ length: 15 }), []);
  const durations = useMemo(
    () => waveBars.map(() => 0.5 + Math.random() * 0.5),
    [waveBars]
  );

  return (
    <section className="spotify-section" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="spotify-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="spotify-decor"></div>

          <div className="spotify-content">
            {/* Musiqa to'lqini (Visualizer) */}
            <div className="music-waves" aria-hidden="true">
              {waveBars.map((_, i) => (
                <motion.span
                  key={`wave-${i}`}
                  animate={
                    allowMotion
                      ? { height: [10, 30, 15, 35, 10] }
                      : { height: 10 }
                  }
                  transition={
                    allowMotion
                      ? {
                          duration: durations[i],
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                      : { duration: 0 }
                  }
                />
              ))}
            </div>

            <motion.div
              className="spotify-badge"
              animate={allowMotion ? { opacity: [0.5, 1, 0.5] } : { opacity: 1 }}
              transition={allowMotion ? { repeat: Infinity, duration: 2 } : { duration: 0 }}
            >
              {t("music.badge")}
            </motion.div>

            <h2 className="spotify-title">{t("music.title")}</h2>
            <p className="spotify-text">{t("music.text")}</p>

            <motion.div
              className="spotify-action"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            >
              <a
                href="https://open.spotify.com/playlist/0Cd45hEBnvV2KEJGybPsKm?si=1a9de2fa32ea4f03"
                className="spotify-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="play-icon">▶</span> {t("music.button")}
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

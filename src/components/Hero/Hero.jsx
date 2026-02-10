import React, { useEffect, useMemo, useRef, useState, lazy, Suspense } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./Hero.css";
import whiteShadow from "../../assets/white-shadow.png";

// Lazy load LightRays (og‘ir bo‘lishi mumkin)
const LightRays = lazy(() => import("../../component/LightRays"));

// Ikonkalar
import reactIcon from "../../assets/React-Dark.svg";
import jsIcon from "../../assets/JavaScript.svg";
import htmlIcon from "../../assets/HTML.svg";
import cssIcon from "../../assets/CSS.svg";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(true); // hero odatda yuqorida, default true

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

  // Animations faqat view ichida + reduceMotion bo‘lmasa
  const allowMotion = isInView && !shouldReduceMotion;

  const iconTransitions = useMemo(
    () => ({
      i1: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      i2: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      i3: { duration: 3, repeat: Infinity, ease: "easeInOut" },
      i4: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
    }),
    []
  );

  return (
    <section className="hero" id="main" ref={sectionRef}>
      {/* 1. LIGHT RAYS - Eng pastki qavat */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      >
        {allowMotion ? (
          <Suspense fallback={null}>
            <LightRays
              raysOrigin="top-center"
              raysColor="#ffffff"
              raysSpeed={1}
              lightSpread={0.8}
              rayLength={3}
              followMouse={true}
              mouseInfluence={0.05}
              noiseAmount={0}
              distortion={0.2}
              pulsating={true}
              fadeDistance={1}
              saturation={1}
            />
          </Suspense>
        ) : null}
      </div>

      {/* 2. IKONKALAR */}
      <motion.img
        src={reactIcon}
        className="f-icon i1"
        alt="React"
        decoding="async"
        loading="eager"
        fetchPriority="high"
        animate={allowMotion ? { y: [0, -20, 0], rotate: [0, 5, 0] } : false}
        transition={allowMotion ? iconTransitions.i1 : undefined}
        draggable={false}
      />
      <motion.img
        src={jsIcon}
        className="f-icon i2"
        alt="JavaScript"
        decoding="async"
        loading="eager"
        fetchPriority="high"
        animate={allowMotion ? { y: [0, 20, 0], rotate: [0, -5, 0] } : false}
        transition={allowMotion ? iconTransitions.i2 : undefined}
        draggable={false}
      />
      <motion.img
        src={htmlIcon}
        className="f-icon i3"
        alt="HTML"
        decoding="async"
        loading="eager"
        fetchPriority="high"
        animate={allowMotion ? { y: [0, -15, 0] } : false}
        transition={allowMotion ? iconTransitions.i3 : undefined}
        draggable={false}
      />
      <motion.img
        src={cssIcon}
        className="f-icon i4"
        alt="CSS"
        decoding="async"
        loading="eager"
        fetchPriority="high"
        animate={allowMotion ? { y: [0, 15, 0] } : false}
        transition={allowMotion ? iconTransitions.i4 : undefined}
        draggable={false}
      />

      {/* 3. ASOSIY MATN QAVATI */}
      <div style={{ position: "relative", zIndex: 1, width: "100%" }}>
        <div className="container">
          <div className="hero__inner">
            <motion.h2
              className="hero__title"
              initial={{ opacity: 0.5, y: 30 }}
              animate={
                allowMotion
                  ? { opacity: 1, y: [0, -10, 0] }
                  : { opacity: 1, y: 0 }
              }
              transition={
                allowMotion
                  ? {
                      duration: 3,
                      ease: "easeInOut",
                      repeat: Infinity,
                      repeatType: "reverse",
                    }
                  : { duration: 0 }
              }
            >
              {t("hero.welcome")} <br />
              {t("hero.subtitle")}
            </motion.h2>

            <motion.a
              href="#about"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <button type="button" className="hero__btn">
                {t("hero.button")} →
              </button>
            </motion.a>

            <img
              src={whiteShadow}
              alt=""
              className="white-shadow"
              style={{ opacity: 0.3 }}
              decoding="async"
              loading="eager"
              fetchPriority="high"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

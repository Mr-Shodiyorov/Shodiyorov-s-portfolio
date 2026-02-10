import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./Skills.css";
import { useTranslation } from "react-i18next";

// Assets import
import html from "../../assets/html.svg";
import css from "../../assets/css.svg";
import javascript from "../../assets/javascript.svg";
import react from "../../assets/react.svg";
import typescript from "../../assets/type.svg";
import github from "../../assets/github.svg";
import whiteShadow from "../../assets/white-shadow.png";

export default function Skills() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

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

  const skillsData = useMemo(
    () => [
      {
        img: html,
        key: "html",
        name: t("SkillLang.items.html"),
        percentage: 95,
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      },
      {
        img: css,
        key: "css",
        name: t("SkillLang.items.css"),
        percentage: 90,
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      },
      {
        img: javascript,
        key: "js",
        name: t("SkillLang.items.js"),
        percentage: 85,
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      },
      {
        img: react,
        key: "react",
        name: t("SkillLang.items.react"),
        percentage: 80,
        url: "https://react.dev/",
      },
      {
        img: typescript,
        key: "ts",
        name: t("SkillLang.items.ts"),
        percentage: 92,
        url: "https://www.typescriptlang.org/",
      },
      {
        img: github,
        key: "github",
        name: t("SkillLang.items.github"),
        percentage: 80,
        url: "https://github.com/",
      },
    ],
    [t]
  );

  // seamless loop uchun 3x (sening logikangni saqladik)
  const marqueeSkills = useMemo(
    () => [...skillsData, ...skillsData, ...skillsData],
    [skillsData]
  );

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="container">
        <div className="skills__inner">
          <motion.div
            className="skills__content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="skills__title">{t("SkillLang.title")}</h2>
            <p className="skills__subtitle">{t("SkillLang.subtitle")}</p>
          </motion.div>

          {/* ✅ LOOP MARQUEE */}
          <div className="skills__marquee" aria-label="Skills marquee">
            <motion.div
              className="skills__track"
              animate={allowMotion ? { x: ["0%", "-33.333%"] } : { x: "0%" }}
              transition={
                allowMotion
                  ? {
                      duration: 18,
                      ease: "linear",
                      repeat: Infinity,
                    }
                  : { duration: 0 }
              }
            >
              {marqueeSkills.map((skill, index) => (
                <a
                  key={`${skill.key}-${index}`} // stabilroq, url ham bo‘lardi
                  href={skill.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="skill-card skill-card--marquee"
                  style={{ textDecoration: "none" }}
                >
                  <img
                    className="logo"
                    src={skill.img}
                    alt={skill.name}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <span>{skill.name}</span>
                </a>
              ))}
            </motion.div>
          </div>

          {/* ✅ PROGRESS */}
          <div className="skills__progress-container">
            {skillsData.map((skill) => (
              <div key={skill.key} className="skill-progress-item">
                <div className="skill-progress-info">
                  <span className="skill-progress-name">{skill.name}</span>
                  <span className="skill-progress-number">
                    {skill.percentage}%
                  </span>
                </div>
                <div className="skill-progress-bg">
                  <motion.div
                    className="skill-progress-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                  />
                </div>
              </div>
            ))}
          </div>

          <motion.img
            src={whiteShadow}
            className="skills__white-shadow"
            alt=""
            decoding="async"
            loading="lazy"
            animate={allowMotion ? { opacity: [0.3, 0.6, 0.3] } : { opacity: 0.3 }}
            transition={allowMotion ? { duration: 4, repeat: Infinity } : { duration: 0 }}
            aria-hidden="true"
            draggable={false}
          />
          <motion.img
            src={whiteShadow}
            className="skills__white-shadow-2"
            alt=""
            decoding="async"
            loading="lazy"
            animate={allowMotion ? { opacity: [0.3, 0.6, 0.3] } : { opacity: 0.3 }}
            transition={allowMotion ? { duration: 4, repeat: Infinity } : { duration: 0 }}
            aria-hidden="true"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
}

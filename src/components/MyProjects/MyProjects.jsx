import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import "./MyProjects.css";
import { useTranslation } from "react-i18next";

export default function MyProjects() {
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

  const allowArrowMotion = isInView && !shouldReduceMotion;

  return (
    <section id="projects" className="projects-showcase" ref={sectionRef}>
      <div className="container">
        <motion.div
          className="showcase-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <div className="glow-effect"></div>

          <div className="showcase-content">
            <motion.span
              className="section-badge"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
            >
              {t("myProjects.badge")}
            </motion.span>

            <h2 className="showcase-title">{t("myProjects.title")}</h2>

            <p className="showcase-text">{t("myProjects.text")}</p>

            <div className="showcase-divider"></div>

            <p className="showcase-subtext">{t("myProjects.subtext")}</p>

            <motion.div
              className="btn-container"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            >
              <Link to="/projects" className="modern-link">
                {t("myProjects.button")}
                <motion.span
                  animate={allowArrowMotion ? { x: [0, 5, 0] } : { x: 0 }}
                  transition={
                    allowArrowMotion
                      ? { repeat: Infinity, duration: 1.5 }
                      : { duration: 0 }
                  }
                  aria-hidden="true"
                >
                  →
                </motion.span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

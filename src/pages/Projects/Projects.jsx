import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import projects from "../../project-data.js";
import "./Projects.css";
import ClickSpark from "@/component/ClickSpark.jsx";

// Lazy heavy effects/background
const CursorBlur = lazy(() => import("../../components/CursonBlur/CursonBlur.jsx"));
const Squares = lazy(() => import("../../component/Squares"));

export default function Projects() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const sectionRef = useRef(null);
  const [showBg, setShowBg] = useState(false);

  // Background faqat page ko‘rinishda bo‘lsa yuklansin
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowBg(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const containerVariants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
      },
    }),
    []
  );

  const cardVariants = useMemo(
    () => ({
      hidden: { opacity: 0, scale: 0.9, y: 20 },
      visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" },
      },
    }),
    []
  );

  const sparkProps = useMemo(
    () => ({
      sparkColor: "#fff",
      sparkSize: 12,
      sparkRadius: 20,
      sparkCount: 10,
      duration: 400,
      easing: "ease-out",
      extraScale: 1.5,
    }),
    []
  );

  const Wrapper = shouldReduceMotion ? React.Fragment : ClickSpark;
  const wrapperProps = shouldReduceMotion ? {} : sparkProps;

  const handleBackClick = () => {
    // UI o‘zgarmaydi: faqat timeout o‘rniga raf
    requestAnimationFrame(() => {
      const element = document.getElementById("projects");
      element?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <Wrapper {...wrapperProps}>
      <section className="projects" id="projects" ref={sectionRef}>
        {/* full-cover Squares background */}
        <div className="projects-squares-wrapper" aria-hidden="true">
          {!shouldReduceMotion && showBg ? (
            <Suspense fallback={null}>
              <Squares
                speed={0.5}
                squareSize={40}
                size={40}
                direction="diagonal"
                borderColor="#271E37"
                hoverFillColor="#222222"
                hoverColor="#222222"
                className="custom-squares"
              />
            </Suspense>
          ) : null}
        </div>

        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : undefined}
            className="section-title"
          >
            {t("projectsPage.title")}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={shouldReduceMotion ? { duration: 0 } : undefined}
            className="section-link"
          >
            <Link className="error__back" to="/" onClick={handleBackClick}>
              {t("projectsPage.back")}
            </Link>
          </motion.div>

          <motion.ul
            className="project-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {projects.map((project) => (
              <motion.li
                key={project.id}
                className="project-card"
                variants={cardVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -10 }}
              >
                <Link to={`/projects/${project.id}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                  <h3>{project.title}</h3>
                  <p>{project.shortDesc}</p>
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {!shouldReduceMotion ? (
          <Suspense fallback={null}>
            <CursorBlur />
          </Suspense>
        ) : null}
      </section>
    </Wrapper>
  );
}

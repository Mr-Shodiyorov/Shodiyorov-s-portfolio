import React, { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import projects from "../../project-data";
import "./ProjectsItem.css";
import { useTranslation } from "react-i18next";
import ClickSpark from "@/component/ClickSpark";

// Lazy load heavy effects
const CursorBlur = lazy(() => import("../../components/CursonBlur/CursonBlur"));
const Aurora = lazy(() => import("../../component/Aurora"));

export default function ProjectItem() {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();
  const { id } = useParams();

  const project = useMemo(
    () => projects.find((item) => item.id === Number(id)),
    [id]
  );

  const sectionRef = useRef(null);
  const [showAurora, setShowAurora] = useState(false);

  // Aurora faqat ko‘rinishda ishlasin (GPU/CPU yengillashadi)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowAurora(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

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

  if (!project) return <div>{t("projectItem.notFound")}</div>;

  return (
    <Wrapper {...wrapperProps}>
      <motion.section
        ref={sectionRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.5 }}
        className="project-detail"
      >
        {/* Aurora background */}
        <div className="project-aurora-wrapper" aria-hidden="true">
          {!shouldReduceMotion && showAurora ? (
            <Suspense fallback={null}>
              <Aurora
                colorStops={["#ffffff", "#ffffff", "#ffffff"]}
                blend={0.39}
                amplitude={1.0}
                speed={1.4}
              />
            </Suspense>
          ) : null}
        </div>

        <div className="container">
          <div className="project__top">
            <motion.img
              initial={shouldReduceMotion ? false : { x: -50, opacity: 0 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
              transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.2, duration: 0.6 }}
              src={project.image}
              alt={project.title}
              className="project-detail__image"
              decoding="async"
              loading="eager"
              fetchPriority="high"
              draggable={false}
            />

            <motion.div
              initial={shouldReduceMotion ? false : { x: 50, opacity: 0 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0, opacity: 1 }}
              transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.3, duration: 0.6 }}
              className="project__content"
            >
              <h2>{project.title}</h2>
              <p>{project.fullDesc}</p>
            </motion.div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { y: 30, opacity: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
            transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.5 }}
            className="project-tech"
          >
            <h4>{t("projectItem.techTitle")}</h4>
            <ul>
              {project.tech.map((tech) => (
                <motion.li
                  key={tech} // index emas (agar unique bo‘lsa)
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.5 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                  transition={shouldReduceMotion ? { duration: 0 } : undefined}
                >
                  {tech}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={shouldReduceMotion ? { duration: 0 } : { delay: 0.8 }}
            className="project-links"
          >
            <motion.a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn primary"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            >
              {t("projectItem.viewBtn")}
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={shouldReduceMotion ? { duration: 0 } : { delay: 1 }}
          >
            <Link to="/projects" className="btn back-btn">
              {t("projectItem.backBtn")}
            </Link>
          </motion.div>
        </div>

        {!shouldReduceMotion ? (
          <Suspense fallback={null}>
            <CursorBlur />
          </Suspense>
        ) : null}
      </motion.section>
    </Wrapper>
  );
}

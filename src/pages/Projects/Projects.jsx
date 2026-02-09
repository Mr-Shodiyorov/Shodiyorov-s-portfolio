import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import projects from "../../project-data.js";
import "./Projects.css";
import CursorBlur from "../../components/CursonBlur/CursonBlur.jsx";
import ClickSpark from "@/component/ClickSpark.jsx";
// adjust path if your Squares component lives elsewhere
import Squares from "../../component/Squares";

export default function Projects() {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <ClickSpark
      sparkColor="#fff"
      sparkSize={12}
      sparkRadius={20}
      sparkCount={10}
      duration={400}
      easing={"ease-out"}
      extraScale={1.5}
    >
      <section className="projects" id="projects">
        {/* full-cover Squares background */}
        <div className="projects-squares-wrapper" aria-hidden="true">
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
        </div>

        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-title"
          >
            {t("projectsPage.title")}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="section-link"
          >
            <Link
              className="error__back"
              to="/"
              onClick={() => {
                setTimeout(() => {
                  const element = document.getElementById("projects");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
            >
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
                whileHover={{ y: -10 }}
              >
                <Link to={`/projects/${project.id}`}>
                  <img src={project.image} alt={project.title} />
                  <h3>{project.title}</h3>
                  <p>{project.shortDesc}</p>
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <CursorBlur />
      </section>
    </ClickSpark>
  );
}
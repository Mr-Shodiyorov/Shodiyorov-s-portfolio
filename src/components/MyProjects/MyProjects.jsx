import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./MyProjects.css";
import { useTranslation } from "react-i18next";

export default function MyProjects() {
  const { t } = useTranslation();

  return (
    <section id="projects" className="projects-showcase">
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
            >
              {t("myProjects.badge")}
            </motion.span>

            <h2 className="showcase-title">{t("myProjects.title")}</h2>

            <p className="showcase-text">
              {t("myProjects.text")}
            </p>

            <div className="showcase-divider"></div>

            <p className="showcase-subtext">
              {t("myProjects.subtext")}
            </p>

            <motion.div
              className="btn-container"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/projects" className="modern-link">
                {t("myProjects.button")}
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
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
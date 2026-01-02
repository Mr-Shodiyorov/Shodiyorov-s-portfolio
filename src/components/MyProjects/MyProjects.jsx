import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./MyProjects.css";

export default function MyProjects() {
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
          {/* Orqa fondagi harakatlanuvchi nur */}
          <div className="glow-effect"></div>

          <div className="showcase-content">
            <motion.span 
              className="section-badge"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Selected Works
            </motion.span>

            <h2 className="showcase-title">My Projects</h2>
            
            <p className="showcase-text">
              Over the past months, I’ve been building different types of
              websites and web applications to improve my skills and gain
              real-world experience.
            </p>

            <div className="showcase-divider"></div>

            <p className="showcase-subtext">
              Transforming ideas into functional, user-friendly websites.
            </p>

            <motion.div
              className="btn-container"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/projects" className="modern-link">
                View Gallery 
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
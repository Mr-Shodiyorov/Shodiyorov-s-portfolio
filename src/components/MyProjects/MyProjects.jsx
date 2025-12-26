import React from "react";
import { motion } from "framer-motion";
import "./MyProjects.css";
import { Link } from "react-router-dom";

export default function MyProjects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <>
      <section id="projects" className="home-projects">
        <div className="container">
          <motion.div
            className="home-projects__header"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            <motion.h2 variants={itemVariants}>My Projects</motion.h2>
            <motion.p variants={itemVariants} className="intro-text">
              Over the past months, I’ve been building different types of
              websites and web applications to improve my skills and gain
              real-world experience.
            </motion.p>
            <motion.p variants={itemVariants} className="highlight-text">
              Here are a few of my favorite projects that show my journey as a
              developer and my ability to turn ideas into functional,
              user-friendly websites.
            </motion.p>
          </motion.div>

          <motion.div
            className="home-projects__footer"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <motion.div
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Link to="/projects" className="view-all">
                View All Projects →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

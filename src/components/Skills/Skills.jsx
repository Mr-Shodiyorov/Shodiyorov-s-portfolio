import React from "react";
import { motion } from "framer-motion";
import "./Skills.css";
import html from "../../assets/html.svg";
import css from "../../assets/css.svg";
import javascript from "../../assets/javascript.svg";
import react from "../../assets/react.svg";
import typescript from "../../assets/type.svg";
import github from "../../assets/github.svg";
import whiteShadow from "../../assets/white-shadow.png";

export default function Skills() {
  const skillsData = [
    {
      img: html,
      name: "HTML5",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    },
    {
      img: css,
      name: "CSS3",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    },
    {
      img: javascript,
      name: "JavaScript",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    },
    { img: react, name: "React", url: "https://react.dev/" },
    {
      img: typescript,
      name: "TypeScript",
      url: "https://www.typescriptlang.org/",
    },
    { img: github, name: "GitHub", url: "https://github.com/" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 260, damping: 20 },
    },
  };

  return (
    <>
      <section id="skills" className="skills">
        <div className="container">
          <div className="skills__inner">
            <motion.div
              className="skills__content"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="skills__title">My Skills</h2>
              <p className="skills__subtitle">
                Technologies and tools I use to build modern, responsive
                websites that look good and work well on all devices. I focus on
                writing clean code and making websites easy to use and fast.
              </p>
            </motion.div>

            <motion.div
              className="skills__grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {skillsData.map((skill, index) => (
                <motion.a
                  key={index}
                  href={skill.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="skill-card"
                  variants={cardVariants}
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <img className="logo" src={skill.img} alt={skill.name} />
                  <span>{skill.name}</span>
                </motion.a>
              ))}
            </motion.div>
            <motion.img
              src={whiteShadow}
              className="skills__white-shadow"
              alt=""
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </div>
        </div>
      </section>
    </>
  );
}

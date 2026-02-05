import React from "react";
import { motion } from "framer-motion";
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

  const skillsData = [
    {
      img: html,
      name: t("SkillLang.items.html"),
      percentage: 95,
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    },
    {
      img: css,
      name: t("SkillLang.items.css"),
      percentage: 90,
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    },
    {
      img: javascript,
      name: t("SkillLang.items.js"),
      percentage: 85,
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    },
    { 
      img: react, 
      name: t("SkillLang.items.react"), 
      percentage: 80, 
      url: "https://react.dev/" 
    },
    {
      img: typescript,
      name: t("SkillLang.items.ts"),
      percentage: 92,
      url: "https://www.typescriptlang.org/",
    },
    { 
      img: github, 
      name: t("SkillLang.items.github"), 
      percentage: 80, 
      url: "https://github.com/" 
    },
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
            <h2 className="skills__title">{t("SkillLang.title")}</h2>
            <p className="skills__subtitle">{t("SkillLang.subtitle")}</p>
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

          <div className="skills__progress-container">
            {skillsData.map((skill, index) => (
              <div key={`${index}-${skill.name}`} className="skill-progress-item">
                <div className="skill-progress-info">
                  <span className="skill-progress-name">{skill.name}</span>
                  <span className="skill-progress-number">{skill.percentage}%</span>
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
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.img
            src={whiteShadow}
            className="skills__white-shadow-2"
            alt=""
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </div>
      </div>
    </section>
  );
}
import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import "./About.css";
import me from "../../assets/me.png";
import whiteShadow from "../../assets/white-shadow.png";
import oval from "../../assets/oval.svg";
import { useTranslation, Trans } from "react-i18next";

export default function About() {
  const { t, i18n } = useTranslation(); // i18n ob'ektini ham olamiz
  const titleText = t("about.title");
  const typingSpeed = 2000 / titleText.length;

  const stats = [
    { number: "1+", label: t("about.stats.experience") },
    { number: "10+", label: t("about.stats.projects") },
    { number: "5+", label: t("about.stats.clients") },
  ];

  const fadeLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } },
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__inner">
          <motion.div
            className="about__left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeLeft}
          >
            <h2 className="about__title">
              {/* key={i18n.language} qo'shildi - til almashganda Typewriter yangilanadi */}
              <Typewriter
                key={i18n.language}
                options={{
                  autoStart: true,
                  loop: true,
                  delay: typingSpeed,
                  cursor: "|",
                }}
                onInit={(typewriter) => {
                  typewriter
                    .typeString(titleText)
                    .pauseFor(1000)
                    .deleteAll()
                    .start();
                }}
              />
            </h2>

            <p className="about__paragraph">
              <Trans i18nKey="about.description">
                Hi, I'm Shodiyorov Shodmuhammad. <br />
                I'm a Front-End Developer who loves building modern and
                responsive websites. <br />
                I focus on writing clean and easy-to-understand code. <br />I
                study at
              </Trans>
              <a
                target="_blank"
                href="https://school.pdp.uz/"
                className="about__school"
              >
                {" "}
                PDP School
              </a>
              .
            </p>

            {/* --- STATS SECTION --- */}
            <div className="about__stats">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="stat-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="stat-number">{stat.number}</h3>
                  <p className="stat-label">{stat.label}</p>
                </motion.div>
              ))}
            </div>
            {/* ---------------------- */}

            <motion.img
              src={whiteShadow}
              alt=""
              className="about__white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2, delay: 0.8 }}
            />
          </motion.div>

          <motion.div
            className="about__right"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeRight}
          >
            <motion.img
              src={me}
              alt="Me"
              className="about__me"
              whileHover={{ scale: 1.05 }}
            />

            <motion.img
              src={oval}
              alt=""
              className="about__oval"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

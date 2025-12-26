import React from "react";
import { motion } from "framer-motion";
import "./About.css";
import me from "../../assets/me.png";
import whiteShadow from "../../assets/white-shadow.png";
import oval from "../../assets/oval.svg";

export default function About() {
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
            <h2 className="about__title">Who Am I?</h2>
            <p className="about__paragraph">
              Hi, I'm Shodiyorov Shodmuhammad. <br />
              I'm a Front-End Developer who loves building modern and responsive
              websites. <br />
              I focus on writing clean and easy-to-understand code. <br />
              In my free time, I enjoy watching movies and listening to music.{" "}
              <br />I study at{" "}
              <a
                target="_blank"
                href="https://school.pdp.uz/"
                className="about__school"
              >
                PDP School
              </a>
              , an IT-focused school where I’ve learned how to create modern and
              responsive websites. During my studies, I’ve gained strong
              knowledge of front-end development, including HTML, CSS,
              JavaScript, and React.
            </p>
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
            <motion.img
              src={oval}
              alt=""
              className="about__oval2"
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

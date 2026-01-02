import React from "react";
import { motion } from "framer-motion";
import "./ContactMe.css";
import whiteShadow from "../../assets/white-shadow.png";
import instagram from "../../assets/instagram.svg";
import telegram from "../../assets/telegram.svg";
import github from "../../assets/github.svg";

export default function ContactMe() {
  const revealVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.1,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 15 }, 
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <section id="contact" className="contact">
        <div className="container">
          <motion.div
            className="contact__inner"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={revealVariants}
          >
            <motion.h2 variants={childVariants} className="contact__title">
              Contact with me
            </motion.h2>
            <motion.p variants={childVariants} className="contact__text">
              Get in touch or connect with me on social media.
            </motion.p>

            <motion.div className="contact__box" variants={childVariants}>
              <div className="contact__top">
                <ul className="contact__list">
                  <motion.li variants={childVariants}>
                    <a
                      href="https://www.instagram.com/_sh_shodiyorov/"
                      target="_blank"
                      className="contact__item"
                    >
                      <img
                        className="contact__item-img"
                        src={instagram}
                        alt="Instagram"
                      />
                      <span className="con-span">Follow me on Instagram :</span>
                      <span className="contact__social-links">Instagram</span>
                    </a>
                  </motion.li>

                  <motion.li variants={childVariants}>
                    <a
                      href="https://t.me/ryomenixx"
                      target="_blank"
                      className="contact__item"
                    >
                      <img
                        className="contact__item-img"
                        src={telegram}
                        alt="Telegram"
                      />
                      <span className="con-span">Message me on Telegram :</span>
                      <span className="contact__social-links">Telegram</span>
                    </a>
                  </motion.li>

                  <motion.li variants={childVariants}>
                    <a
                      href="https://github.com/Mr-Shodiyorov"
                      target="_blank"
                      className="contact__item"
                    >
                      <img
                        className="contact__item-img"
                        src={github}
                        alt="GitHub"
                      />
                      <span className="con-span">View my work on GitHub :</span>
                      <span className="contact__social-links">GitHub</span>
                    </a>
                  </motion.li>
                </ul>

                <motion.div
                  variants={childVariants}
                  className="contact__email-box"
                >
                  <h2 className="email__title">
                    You can send me an email ! <br />
                    This is my email : <code>sh.muhammad.itn1@gmail.com</code>
                  </h2>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    href="mailto:sh.muhammad.itn1@gmail.com"
                    className="contact__email"
                  >
                    Send me an email !
                  </motion.a>
                </motion.div>
              </div>

              <motion.div variants={childVariants} className="contact__bottom">
                <p className="user-made">
                  © 2025 Shodiyorov Sh. All rights reserved.
                </p>
                <p className="tech-used">Built with React.js, HTML, and CSS.</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

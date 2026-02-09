// ...existing code...
import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import "./ContactMe.css";
import { useTranslation } from "react-i18next";

import instagram from "../../assets/instagram.svg";
import telegram from "../../assets/telegram.svg";
import github from "../../assets/github.svg";
// added import — adjust path if your Particles component lives elsewhere
import Particles from "../../component/Particles";

export default function ContactMe() {
  const { t } = useTranslation();
  const form = useRef();
  const [status, setStatus] = useState("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 },
    },
  };

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_7g0ucee",
        "template_ex8l8db",
        form.current,
        "3Nx52LHvaX9_q1an6",
      )
      .then(
        (result) => {
          setStatus(t("myContact.success"));
          e.target.reset();
        },
        (error) => {
          console.error("FAILED...", error);
          setStatus(`${t("myContact.error")} (${error.text})`);
        },
      );
  };

  return (
    <footer id="contact" className="contact-section">
      <div className="container">
        {/* Particles background (absolute, behind content) */}
        <div className="contact-particles-wrapper" aria-hidden="true">
          <div style={{ width: "100%", height: "100%", position: "absolute" }}>
            <Particles
              particleColors={["#ffffff"]}
              particleCount={200}
              particleSpread={10}
              speed={0.1}
              particleBaseSize={100}
              moveParticlesOnHover
              alphaParticles={false}
              disableRotation={false}
              pixelRatio={1}
            />
          </div>
        </div>

        <motion.div
          className="contact-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* LEFT: FORM */}
          <motion.div
            variants={itemVariants}
            className="contact-form-container"
          >
            <h2 className="section-title">{t("myContact.title")}</h2>
            <p className="section-desc">
              {t("myContact.desc")}
            </p>

            <form ref={form} onSubmit={sendEmail} className="main-form">
              <div className="input-field">
                <input
                  type="text"
                  name="user_name"
                  placeholder={t("myContact.namePlaceholder")}
                  required
                />
              </div>
              <div className="input-field">
                <input
                  type="email"
                  name="user_email"
                  placeholder={t("myContact.emailPlaceholder")}
                  required
                />
              </div>
              <div className="input-field">
                <textarea
                  name="message"
                  placeholder={t("myContact.msgPlaceholder")}
                  rows="6"
                  required
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: "#f0f0f0" }}
                whileTap={{ scale: 0.98 }}
                className="send-btn"
              >
                {t("myContact.sendBtn")}
              </motion.button>
              {status && <p className="status-text">{status}</p>}
            </form>
          </motion.div>

          {/* RIGHT: SOCIAL CARD */}
          <motion.div variants={itemVariants} className="social-card-wrapper">
            <div className="social-card">
              <h3 className="card-title">{t("myContact.socialTitle")}</h3>
              <div className="social-links">
                {[
                  {
                    img: telegram,
                    name: "Telegram",
                    user: "@ryomenixx",
                    link: "https://t.me/ryomenixx",
                  },
                  {
                    img: instagram,
                    name: "Instagram",
                    user: "_sh_shodiyorov",
                    link: "https://instagram.com/_sh_shodiyorov/",
                  },
                  {
                    img: github,
                    name: "GitHub",
                    user: "Mr-Shodiyorov",
                    link: "https://github.com/Mr-Shodiyorov",
                  },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.link}
                    target="_blank"
                    className="social-box"
                    whileHover={{ x: 10, backgroundColor: "#1a1a1a" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="icon-wrapper">
                      <img src={social.img} alt={social.name} />
                    </div>
                    <div className="social-info">
                      <span>{social.name}</span>
                      <small>{social.user}</small>
                    </div>
                  </motion.a>
                ))}
              </div>
              <div className="contact-footer-info">
                <p>{t("myContact.directEmail")}</p>
                <a href="mailto:sh.muhammad.itn1@gmail.com">
                  sh.muhammad.itn1@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="bottom-copyright">
          <p>© 2026 Shodiyorov Sh. {t("myContact.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
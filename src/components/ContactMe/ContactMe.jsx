import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import "./ContactMe.css";

import instagram from "../../assets/instagram.svg";
import telegram from "../../assets/telegram.svg";
import github from "../../assets/github.svg";

export default function ContactMe() {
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
          console.log("SUCCESS!", result.status, result.text);
          setStatus("Message sent! ✅");
          e.target.reset();
        },
        (error) => {
          console.error("FAILED...", error);
          // Agar bu yerda "The user_id parameter is required" desa, demak Public Key xato.
          // Agar "The service_id parameter is required" desa, Service ID xato.
          setStatus(`Error: ${error.text} ❌`);
        },
      );
  };

  return (
    <footer id="contact" className="contact-section">
      <div className="container">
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
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-desc">
              Have a project in mind? Drop me a message.
            </p>

            <form ref={form} onSubmit={sendEmail} className="main-form">
              <div className="input-field">
                <input
                  type="text"
                  name="user_name"
                  placeholder="Full Name"
                  required
                />
              </div>
              <div className="input-field">
                <input
                  type="email"
                  name="user_email"
                  placeholder="Email Address"
                  required
                />
              </div>
              <div className="input-field">
                <textarea
                  name="message"
                  placeholder="Your Message..."
                  rows="6"
                  required
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: "#f0f0f0" }}
                whileTap={{ scale: 0.98 }}
                className="send-btn"
              >
                Send Message
              </motion.button>
              {status && <p className="status-text">{status}</p>}
            </form>
          </motion.div>

          {/* RIGHT: SOCIAL CARD */}
          <motion.div variants={itemVariants} className="social-card-wrapper">
            <div className="social-card">
              <h3 className="card-title">Social Media</h3>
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
                <p>Direct Email</p>
                <a href="mailto:sh.muhammad.itn1@gmail.com">
                  sh.muhammad.itn1@gmail.com
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="bottom-copyright">
          <p>© 2026 Shodiyorov Sh. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

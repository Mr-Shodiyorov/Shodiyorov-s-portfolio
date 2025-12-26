import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";
import whiteShadow from "../../assets/white-shadow.png";
export default function Hero() {
  return (
    <>
      <section className="hero" id="main">
        <div className="container">
          <div className="hero__inner">
            <motion.h2
              className="hero__title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Welcome to My Portfolio <br />
              Turning ideas into beautiful.
            </motion.h2>

            <motion.a
              href="#about"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <button className="hero__btn">About me →</button>
            </motion.a>

            <motion.img
              src={whiteShadow}
              alt=""
              className="white-shadow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2, delay: 0.8 }}
            />
          </div>
        </div>
      </section>
    </>
  );
}

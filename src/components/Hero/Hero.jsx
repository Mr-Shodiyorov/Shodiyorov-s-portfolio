import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";
import whiteShadow from "../../assets/white-shadow.png";

// LightRays import
import LightRays from "../../component/LightRays";

// Ikonkalar
import reactIcon from "../../assets/React-Dark.svg";
import jsIcon from "../../assets/JavaScript.svg";
import htmlIcon from "../../assets/HTML.svg";
import cssIcon from "../../assets/CSS.svg"; 
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();
  
  return (
    <section className="hero" id="main">
      
      {/* 1. LIGHT RAYS - Eng pastki qavat */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: 0,
        pointerEvents: 'none'
      }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={0.8}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.05}
          noiseAmount={0}
          distortion={0.2}
          pulsating={true}
          fadeDistance={1}
          saturation={1}
        />
      </div>

      {/* 2. IKONKALAR - Bular yana "hero" sectionga nisbatan absolute bo'ladi */}
      <motion.img
        src={reactIcon}
        className="f-icon i1"
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={jsIcon}
        className="f-icon i2"
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={htmlIcon}
        className="f-icon i3"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={cssIcon}
        className="f-icon i4"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 3. ASOSIY MATN QAVATI */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        <div className="container">
          <div className="hero__inner">
            <motion.h2
              className="hero__title"
              initial={{ opacity: 0.5, y: 30 }}
              animate={{
                opacity: 1,
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse",
              }}
            >
              {t("hero.welcome")} <br />
              {t("hero.subtitle")}
            </motion.h2>

            <motion.a
              href="#about"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <button className="hero__btn">{t("hero.button")} →</button>
            </motion.a>

            <img src={whiteShadow} alt="" className="white-shadow" style={{ opacity: 0.3 }} />
          </div>
        </div>
      </div>
    </section>
  );
}
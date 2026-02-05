import React from "react";
import { motion } from "framer-motion";
import "./Music.css";
import { useTranslation } from "react-i18next";

export default function Music() {
  const { t } = useTranslation();

  // To'lqin ustunlari uchun massiv
  const waveBars = Array.from({ length: 15 });

  return (
    <section className="spotify-section">
      <div className="container">
        <motion.div
          className="spotify-card"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="spotify-decor"></div>
          
          <div className="spotify-content">
            {/* Musiqa to'lqini (Visualizer) */}
            <div className="music-waves">
              {waveBars.map((_, i) => (
                <motion.span
                  key={i}
                  animate={{
                    height: [10, 30, 15, 35, 10], // Balandlik o'zgarishi
                  }}
                  transition={{
                    duration: 0.5 + Math.random() * 0.5, // Har biriga turlicha tezlik
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>

            <motion.div 
              className="spotify-badge"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              {t("music.badge")}
            </motion.div>
            
            <h2 className="spotify-title">{t("music.title")}</h2>
            <p className="spotify-text">
              {t("music.text")}
            </p>

            <motion.div
              className="spotify-action"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="https://open.spotify.com/playlist/0Cd45hEBnvV2KEJGybPsKm?si=1a9de2fa32ea4f03"
                className="spotify-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="play-icon">▶</span> {t("music.button")}
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
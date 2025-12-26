import React from "react";
import { motion } from "framer-motion";
import "./Music.css";

export default function Music() {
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
            <motion.div 
              className="spotify-badge"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              Currently Playing
            </motion.div>
            
            <h2 className="spotify-title">My Spotify Vibes</h2>
            <p className="spotify-text">
              Music is my daily fuel. Here are the tracks and playlists that
              inspire me while I’m coding, designing, and building projects.
              Tune in and feel the vibe with me!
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
                <span className="play-icon">▶</span> Listen on Spotify
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
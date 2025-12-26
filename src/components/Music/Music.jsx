import React from "react";
import { motion } from "framer-motion";
import "./Music.css";
import { Link } from "react-router-dom";

export default function Music() {
  return (
    <>
      <section className="home-projects">
        <div className="container">
          <motion.div
            className="home-projects__header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="home-projects__title">My Spotify Vibes</h2>
            <p className="intro-text">
              Music is my daily fuel. Here are the tracks and playlists that
              inspire me while I’m coding, designing, and building projects.
              Tune in and feel the vibe with me!
            </p>
          </motion.div>
          <motion.div
            className="home-projects__footer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a
              href="https://open.spotify.com/playlist/0Cd45hEBnvV2KEJGybPsKm?si=1a9de2fa32ea4f03"
              className="view-all"
            >
              Listen playlist →
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}

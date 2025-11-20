import React from "react";
import "./Music.css";
import { Link } from "react-router-dom";
export default function Music() {
  return (
    <>
      <section className="home-projects">
        <div className="container">
          <div className="home-projects__header">
            <h2 className="home-projects__title">My Spotify Vibes</h2>
            <p className="intro-text">
              Music is my daily fuel. Here are the tracks and playlists that
              inspire me while I’m coding, designing, and building projects.
              Tune in and feel the vibe with me!
            </p>
          </div>
          <div className="home-projects__footer">
            <a
              href="https://open.spotify.com/playlist/0Cd45hEBnvV2KEJGybPsKm?si=1a9de2fa32ea4f03"
              className="view-all">
              Listen playlist →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

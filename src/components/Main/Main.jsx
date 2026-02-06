import React from "react";
import Hero from "../Hero/Hero";
import About from "../About/About";
import Skills from "../Skills/Skills";
import Header from "../Header/Header";
import MyProjects from "../MyProjects/MyProjects";
import ContactMe from "../ContactMe/ContactMe";
import Music from "../Music/Music";
import CursorBlur from "../CursonBlur/CursonBlur";
import ScrollToTop from "../ScrollToTop/ScrollToTop";

// Import ClickSpark from the parent components folder
import ClickSpark from "../ClickSpark.jsx";

export default function Main() {
  return (
    /* Wrapping everything in ClickSpark enables the effect 
           globally across all imported portfolio sections.
        */
    <ClickSpark
      sparkColor="#fff"
      sparkSize={12}
      sparkRadius={20}
      sparkCount={10}
      duration={400}
      easing="ease-out"
      extraScale={1.5}
    >
      <Header />
      <Hero />
      <About />
      <Music />
      <Skills />
      <MyProjects />
      <ContactMe />
      <CursorBlur />
      <ScrollToTop />

    </ClickSpark>
  );
}

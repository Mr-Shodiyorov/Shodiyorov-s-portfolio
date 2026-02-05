import React from 'react'
import Hero from '../Hero/Hero'
import About from '../About/About'
import Skills from '../Skills/Skills'
import Header from '../Header/Header'
import MyProjects from '../MyProjects/MyProjects'
import ContactMe from '../ContactMe/ContactMe'
import Music from '../Music/Music'
import CursorBlur from '../CursonBlur/CursonBlur'
import ScrollToTop from '../ScrollToTop/ScrollToTop'
export default function Main() {
    return (
        <>
            <Header />
            <Hero />
            <About />
            <Music/>
            <Skills />
            <MyProjects/>
            <ContactMe/>
            {/* <CursorBlur /> */}
            <ScrollToTop/>
        </>
        
    )
}

import React from 'react'
import "./Skills.css"
import html from "../../assets/html.svg"
import css from "../../assets/css.svg"
import javascript from "../../assets/javascript.svg"
import react from "../../assets/react.svg"
import typescript from "../../assets/type.svg"
import github from "../../assets/github.svg"
import whiteShadow from "../../assets/white-shadow.png"


export default function Skills() {
    return (
        <>
            <section id="skills" className="skills">
                <div className="container">
                    <div className="skills__inner">
                        <div className='skills__content'>
                            <h2 className="skills__title">My Skills</h2>
                            <p className="skills__subtitle">
                                Technologies and tools I use to build modern, responsive websites that look good and work well on all devices.
                                I focus on writing clean code and making websites easy to use and fast.
                            </p>
                        </div>

                        <div className="skills__grid">
                            <div className="skill-card">
                                <img className='logo' src={html} alt="HTML5" />
                                <span>HTML5</span>
                            </div>
                            <div className="skill-card">
                                <img className='logo' src={css} alt="CSS3" />
                                <span>CSS3</span>
                            </div>
                            <div className="skill-card">
                                <img className='logo' src={javascript} alt="JavaScript" />
                                <span>JavaScript</span>
                            </div>
                            <div className="skill-card">
                                <img className='logo' src={react} alt="React" />
                                <span>React</span>
                            </div>
                            <div className="skill-card">
                                <img className='logo' src={typescript} alt="typescript" />
                                <span>TypeScript</span>
                            </div>
                            <div className="skill-card">
                                <img className='logo' src={github} alt="GitHub" />
                                <span>GitHub</span>
                            </div>
                        </div>
                        <img src={whiteShadow} className='skills__white-shadow' alt="" />
                    </div>
                </div>
            </section>

        </>
    )
}

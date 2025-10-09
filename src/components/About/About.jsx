import React from 'react'
import "./About.css"
import me from "../../assets/me.png"
import whiteShadow from "../../assets/white-shadow.png"
import oval from "../../assets/oval.svg"
export default function About() {
    return (
        <>
            <section id='about' className="about">
                <div className="container">
                    <div className="about__inner">
                        <div className="about__left">
                            <h2 className="about__title">Who Am I?</h2>
                            <p className="about__paragraph">Hi, I'm Shodiyorov Shodmuhammad. <br />
                                I'm a Front-End Developer who loves building modern and responsive websites. <br />
                                I focus on writing clean and easy-to-understand code. <br />
                                In my free time, I enjoy watching movies and listening to music. <br />
                                I study at <a target="_blank" href="https://school.pdp.uz/" className="about__school">PDP School</a>, an IT-focused school where I’ve learned how to create modern and responsive websites.
                                During my studies, I’ve gained strong knowledge of front-end development, including HTML, CSS, JavaScript, and React.</p>
                                <img src={whiteShadow} alt="" className="about__white" />
                        </div>
                        <div className="about__right">
                            <img src={me} alt="" className="about__me" />
                            <img src={oval} alt="" className="about__oval" />
                            <img src={oval} alt="" className="about__oval2" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

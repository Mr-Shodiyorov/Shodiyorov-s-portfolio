import React from 'react'
import "./Hero.css"
import whiteShadow from "../../assets/white-shadow.png"
export default function Hero() {
    return (
        <>
            <section className="hero" id='main'>
                <div className="container">
                    <div className="hero__inner">
                        <h2 className="hero__title">Welcome to My Portfolio <br />
                            Turning ideas into beautiful.</h2>
                        <a href="#about"><button className='hero__btn'>About me →</button></a>
                        <img src={whiteShadow} alt="" className="white-shadow" />
                    </div>
                </div>
            </section>
        </>
    )
}

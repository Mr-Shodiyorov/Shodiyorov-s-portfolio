import React from 'react'
import "./ContactMe.css"
import whiteShadow from "../../assets/white-shadow.png"
import instagram from "../../assets/instagram.svg"
import telegram from "../../assets/telegram.svg"
import github from "../../assets/github.svg"

export default function ContactMe() {
    return (
        <>
            <section id='contact' className="contact">
                <div className="container">
                    <div className="contact__inner">
                        <h2 className="contact__title">
                            Contact with me
                        </h2>
                        <p className="contact__text">Get in touch or connect with me on social media.</p>
                        <div className="contact__box">
                            <div className="contact__top">
                                <ul className="contact__list">
                                    <li className="contact__item">
                                        <img className='contact__item-img' src={instagram} alt="" /><span className="con-span">Follow me on Instagram :</span> <a target="_blank" href="https://www.instagram.com/_sh_shodiyorov/" className="contact__social-links">Instagram</a>
                                    </li>
                                    <li className="contact__item">
                                        <img className='contact__item-img' src={telegram} alt="" /><span className="con-span">Message me on Telegram :</span> <a target="_blank" href="https://t.me/ryomenixx" className="contact__social-links">Telegram</a>
                                    </li>
                                    <li className="contact__item">
                                        <img className='contact__item-img' src={github} alt="" /> <span className="con-span">View my work on GitHub :</span> <a target="_blank" href="https://github.com/Mr-Shodiyorov" className="contact__social-links">GitHub</a>
                                    </li>
                                </ul>
                                <div className="contact__email-box">
                                    <h2 className="email__title">
                                        You can send me an email ! <br />
                                        This is my email : <code>sh.muhammad.itn1@gmail.com</code>
                                    </h2>
                                    <a href="mailto:sh.muhammad.itn1@gmail.com" className="contact__email">Send me an email !</a>
                                </div>
                            </div>
                            <div className="contact__bottom">
                                <p className="user-made">© 2025 Shodiyorov Sh. All rights reserved.</p>
                                <p className="tech-used">Built with React.js, HTML, and CSS.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

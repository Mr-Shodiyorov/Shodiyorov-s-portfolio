import React from 'react'
import "./MyProjects.css"
import { Link } from 'react-router-dom'
export default function MyProjects() {
    return (
        <>
            <section id='projects' className="home-projects">
                <div className="container">
                    <div className="home-projects__header">
                        <h2>My Projects</h2>
                        <p className="intro-text">
                            Over the past months, I’ve been building different types of websites and web applications
                            to improve my skills and gain real-world experience.
                        </p>
                        <p className="highlight-text">
                            Here are a few of my favorite projects that show my journey as a developer and my ability to
                            turn ideas into functional, user-friendly websites.
                        </p>
                    </div>
                    <div className="home-projects__footer">
                        <Link to="/projects" className="view-all">
                            View All Projects →
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}

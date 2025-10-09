import React from 'react'
import projects from "../../project-data.js";
import { Link } from 'react-router-dom';
import "./Projects.css"


export default function Projects() {
  return (
    <>
      <section className="projects">
        <div className="container">
          <h2 className="section-title">My Projects</h2>
          <div className='section-link'>
            <Link className='error__back' to="/">Back to home page</Link > 
          </div>

          <ul className="project-grid">
            {projects.map((project) => (
              <li key={project.id} className="project-card">
                <Link to={`/projects/${project.id}`}>
                  <img src={project.image} alt={project.title} />
                  <h3>{project.title}</h3>
                  <p>{project.shortDesc}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

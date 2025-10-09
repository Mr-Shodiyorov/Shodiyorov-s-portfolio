// src/pages/ProjectDetail.jsx
import { useParams, Link } from "react-router-dom";
import projects from "../../project-data";
import "./ProjectsItem.css"
export default function ProjectItem() {
  const { id } = useParams();
  const Project = projects.find((item) => item.id === Number(id));

  return (
    <section className="project-detail">
      <div className="container">
        <div className="project__top">
          <img src={Project.image} alt={Project.title} className="project-detail__image" />
          <div className="project__content">
            <h2>{Project.title}</h2>
            <p>{Project.fullDesc}</p>
          </div>
        </div>
        <div className="project-tech">
          <h4>Technologies Used:</h4>
          <ul>
            {Project.tech.map((t, index) => (
              <li key={index}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="project-links">
          <a href={Project.liveLink} target="_blank" rel="noopener noreferrer" className="btn primary">
            View this project
          </a>
        </div>

        <Link to="/projects" className="btn back-btn">Back to Projects</Link>
      </div>
    </section>
  );
}

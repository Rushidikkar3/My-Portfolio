import React from "react";
import project1 from "../assets/project1.png";
import "./Projects.css";

const projectsData = [
  {
    id: 1,
    title: "Virtual Trial Room",
    description: "YOLOv8 + OpenCV based virtual try-on web app.",
    image: project1,
    techStack: ["YOLOv8", "OpenCV", "React.js"],
    demoLink: "https://your-demo-link.com",
    codeLink: "https://github.com/yourgithub/virtual-trial-room",
  },
  // Add more projects as needed
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image-wrapper">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.techStack.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Live Demo
                </a>
                <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

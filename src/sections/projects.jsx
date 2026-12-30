import { ExternalLink, Code2 } from "lucide-react";
import {projects} from "../data/projects";
import "../styles/project.css";

function Projects() {
    return (
        <section id="projects" className="project-section">
            <div className="project-container">
                
                <p className="project-tag">MY WORK</p>

                <h2 className="project-title">
                    featured <span>projects</span>
                </h2>
                <p className="project-description">
                      Some projects I've worked on while learning web development.</p>

                      <div className="project-grid">
                        {projects.map((project) => (
                            <article key={project.id} className="project-card">

                        <div className="project-content">
                            <h3> {project.title} </h3>
                            <p>{project.description}</p>

                            <div className="project-technologies">
                        {project.technologies.map ((tech) => (
                            <span key={tech}>{tech}</span>
                        ))}        
                        </div>

                        <div className="project-links">
                            <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                                <Code2 size={18} />
                                GitHub </a>

                            {project.liveLink && (
                                <a href={project.liveLink} target="_blank" rel=" noopener noreferrer">
                                    <ExternalLink size={18} />
                                    Live Demo </a>
                            )}
                              </div>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
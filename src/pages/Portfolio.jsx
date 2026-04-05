import React from "react";
import ProjectCard from "../components/ProjectCard"; // path benar ke ProjectCard
import { AnimatePresence } from "framer-motion";

const Portfolio = ({ projects }) => {
  return (
    <section className="projects">
      {/* JUDUL */}
      <h1 className="projects-title">
        <span className="blue">My</span> Projects
      </h1>

      {/* GRID PROJECT */}
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <a
              href={project.link}
              className="project-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lihat Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
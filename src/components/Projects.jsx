import React from 'react';
import './Projects.css';
import projects from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <div key={i} className="project-card">
            <img src={require(`../assets/images/${p.image}`)} alt={p.title} />
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <a href={p.link} target="_blank" rel="noreferrer" className="btn">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
}

import React from 'react';
import './Project.css';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';

const projects = [
  {
    name: 'Thoughtful Nurse',
    ext: '.io',
    description: 'A portfolio about a nurse that educates female children and their prain on period/hygiene education.',
    stack: ['React', 'CSS'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
  {
    name: 'Booseere',
    ext: '.io',
    description: 'A financial app for a cooperative.',
    stack: ['React', 'css'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
  {
    name: 'Mika water solution',
    ext: '.io',
    description: 'A portfolio that showcase the plumbing service of one of the best plumbing company in Abuja.',
    stack: ['React', 'Css'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
  {
    name: 'Scitech',
    ext: '.com.ng',
    description: 'a portfolio for a labolatory/consulting company',
    stack: ['React', 'css'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
  {
    name: 'Ilobu Tilers Association',
    ext: '.com.ng',
    description: 'My first portfolio build — where I learned to care about animation timing.',
    stack: ['React', 'css'],
    live: 'https://example.com',
    code: 'https://github.com',
  }
];

const Projects = () => {
  return (
    <section className="projects" id="Projects">
      <div className="projects-glow" aria-hidden="true" />

      <div className="projects-inner">
        <p className="projects-eyebrow">
          <span className="eyebrow-dot" />
          Projects
        </p>

        <h2 className="projects-title">
          Six builds, <span className="projects-highlight">six lessons</span>
        </h2>

        <p className="projects-subtext">
          A mix of client work and personal builds — each one taught me
          something I still use today.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.name}>
              <div className="project-tab">
                <span className="project-tab-dot" aria-hidden="true" />
                <span className="project-tab-name">
                  {project.name.toLowerCase().replace(/\s+/g, '-')}
                  <span className="project-tab-ext">{project.ext}</span>
                </span>
              </div>

              <div className="project-body">
                <h3 className="project-name">{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span className="project-tag" key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  
                   <a href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Live <FaArrowUpRightFromSquare />
                  </a>
                  
                    <a href={project.code}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Code <FaGithub />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
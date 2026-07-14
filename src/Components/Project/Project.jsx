import React from 'react';
import './Project.css';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';

const projects = [
  {
    name: 'TaskFlow',
    ext: '.app',
    description: 'A drag-and-drop task manager with real-time sync across devices.',
    stack: ['React', 'Firebase', 'CSS'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
  {
    name: 'Weatherly',
    ext: '.app',
    description: 'A minimal weather dashboard with hourly forecasts and saved locations.',
    stack: ['React', 'OpenWeather API'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
  {
    name: 'Storefront',
    ext: '.shop',
    description: 'A responsive e-commerce storefront with cart, checkout, and filters.',
    stack: ['Next.js', 'Stripe', 'Sass'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
  {
    name: 'DevNotes',
    ext: '.md',
    description: 'A markdown-based note-taking app with tags, search, and dark mode.',
    stack: ['React', 'IndexedDB'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
  {
    name: 'Portfolio v1',
    ext: '.site',
    description: 'My first portfolio build — where I learned to care about animation timing.',
    stack: ['HTML', 'CSS', 'JS'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
  {
    name: 'Chatly',
    ext: '.io',
    description: 'A real-time chat app with rooms, typing indicators, and read receipts.',
    stack: ['React', 'Socket.io', 'Node'],
    live: 'https://example.com',
    code: 'https://github.com',
  },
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
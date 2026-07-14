import React from 'react';
import './Skills.css';

const skillGroups = [
  {
    title: 'Frontend',
    file: 'frontend.pkg',
    items: [
      { name: 'react', tag: '^18.2' },
      { name: 'javascript', tag: 'es2023' },
      { name: 'css3 / sass', tag: 'modern' },
      { name: 'next.js', tag: '^14' },
    ],
  },
  {
    title: 'Tools & Workflow',
    file: 'tools.pkg',
    items: [
      { name: 'git & github', tag: 'daily' },
      { name: 'figma', tag: 'design' },
      { name: 'vite', tag: '^5' },
      { name: 'vs code', tag: 'editor' },
    ],
  },
  {
    title: 'Design & UX',
    file: 'design.pkg',
    items: [
      { name: 'responsive design', tag: 'mobile-first' },
      { name: 'accessibility', tag: 'wcag 2.1' },
      { name: 'design systems', tag: 'tokens' },
      { name: 'motion & micro-ux', tag: 'subtle' },
    ],
  },
  {
    title: 'Practices',
    file: 'practices.pkg',
    items: [
      { name: 'performance tuning', tag: 'core web vitals' },
      { name: 'clean code', tag: 'readable' },
      { name: 'testing', tag: 'jest' },
      { name: 'code review', tag: 'collaborative' },
    ],
  },
];

const Skills = () => {
  return (
    <section className="skills" id="Skills">
      <div className="skills-glow" aria-hidden="true" />

      <div className="skills-inner">
        <p className="skills-eyebrow">
          <span className="eyebrow-dot" />
          Skills
        </p>

        <h2 className="skills-title">
          Tools I reach for, <span className="skills-highlight">on repeat</span>
        </h2>

        <p className="skills-subtext">
          Everything below has shipped in a real project — not just a
          resume line. Grouped the way I actually think about them.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="pkg-card" key={group.title}>
              <div className="pkg-card-header">
                <span className="pkg-card-title">{group.title}</span>
                <span className="pkg-card-file">{group.file}</span>
              </div>

              <ul className="pkg-list">
                {group.items.map((item) => (
                  <li className="pkg-item" key={item.name}>
                    <span className="pkg-dot" aria-hidden="true" />
                    <span className="pkg-name">{item.name}</span>
                    <span className="pkg-tag">{item.tag}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
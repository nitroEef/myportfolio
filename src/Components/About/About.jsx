import React from 'react';
import './About.css';

const stats = [
  { value: '3+', label: 'Years shipping' },
  { value: '20+', label: 'Projects launched' },
  { value: '100%', label: 'Semicolons respected' },
];

const skills = ['React', 'JavaScript', 'CSS', 'Node.js', 'Git', 'Figma', 'Accessibility', 'Performance'];

const About = () => {
  return (
    <section className="about" id="About">
      <div className="about-glow" aria-hidden="true" />

      <div className="about-inner">
        <div className="about-visual">
          <div className="terminal-card">
            <div className="code-card-header">
              <span className="code-dot dot-red" />
              <span className="code-dot dot-gold" />
              <span className="code-dot dot-emerald" />
              <span className="code-card-name">whoami.sh</span>
            </div>

            <div className="terminal-body">
              <p className="terminal-line">
                <span className="prompt">$</span> whoami
              </p>
              <p className="terminal-output">
                Lateef — Frontend Developer based in Lagos, NG
              </p>

              <p className="terminal-line">
                <span className="prompt">$</span> cat focus.txt
              </p>
              <p className="terminal-output">
                Accessible, performant interfaces with clean, maintainable code.
              </p>

              <p className="terminal-line">
                <span className="prompt">$</span> ls skills/
              </p>
              <div className="skill-tags">
                {skills.map((skill) => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>

              <p className="terminal-line terminal-line-end">
                <span className="prompt">$</span>
                <span className="terminal-cursor" aria-hidden="true" />
              </p>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <p className="about-eyebrow">
            <span className="eyebrow-dot" />
            About
          </p>

          <h2 className="about-title">
            Not just shipping features —{' '}
            <span className="about-highlight">crafting</span> experiences
          </h2>

          <p className="about-text">
            I'm a frontend developer who cares about the details most people
            never notice: the 200ms transition that makes an interface feel
            alive, the focus ring that makes it usable, the extra pass that
            makes it fast. I turn designs into interfaces that hold up in
            production, not just in a mockup.
          </p>

          <p className="about-text">
            When I'm not building, I'm usually reading about accessibility
            patterns, tinkering with a side project, or trying to shave
            another 50ms off a page load.
          </p>

          <div className="about-stats">
            {stats.map((stat) => (
              <div className="about-stat" key={stat.label}>
                <span className="about-stat-value">{stat.value}</span>
                <span className="about-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <a href="/resume.pdf" className="btn btn-outline" download>
            Download résumé
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
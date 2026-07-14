import React, { useState, useEffect } from 'react';
import './Herosection.css';
import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6';

const roles = ['Frontend Developer', 'React Engineer', 'UI Craftsman', 'Problem Solver'];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = isDeleting ? 40 : 90;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, displayText.length + 1);
        setDisplayText(next);
        if (next === current) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        const next = current.slice(0, displayText.length - 1);
        setDisplayText(next);
        if (next === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="hero" id="Home">
      <div className="hero-glow hero-glow-gold" aria-hidden="true" />
      <div className="hero-glow hero-glow-emerald" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="eyebrow-dot" />
            Available for new projects
          </p>

          <h1 className="hero-title">
            Hi, I'm <span className="hero-name">Lateef</span>
            <br />
            Your confidential <span className="hero-typewriter">
              {displayText}
              <span className="typewriter-cursor" aria-hidden="true" />
            </span>
          </h1>

          <p className="hero-subtext">
            I design and build fast... accessible interfaces that turn ideas into
            products people enjoy using...from pixel-perfect layouts to the
            logic that powers them.
          </p>

          <div className="hero-actions">
            <a href="#Projects" className="btn btn-primary">View my work</a>
            <a href="#Contact" className="btn btn-outline">Get in touch</a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X (Twitter)">
              <FaXTwitter />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="code-card">
            <div className="code-card-header">
              <span className="code-dot dot-red" />
              <span className="code-dot dot-gold" />
              <span className="code-dot dot-emerald" />
              <span className="code-card-name">profile.js</span>
            </div>

            <pre className="code-card-body">
<span className="code-keyword">const</span> <span className="code-var">developer</span> = {'{'}
  <span className="code-key">name</span>: <span className="code-string">'Lateef'</span>,
  <span className="code-key">role</span>: <span className="code-string">'Frontend Developer'</span>,
  <span className="code-key">stack</span>: [<span className="code-string">'React'</span>, <span className="code-string">'JavaScript'</span>, <span className="code-string">'CSS'</span>],
  <span className="code-key">focus</span>: <span className="code-string">'clean, fast UI'</span>,
{'}'};
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
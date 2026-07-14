import React, { useState, useEffect } from 'react';
import './Header.css';
import { FaBars } from 'react-icons/fa6';
import { FaTimes } from 'react-icons/fa';

const navItems = [
  { label: 'home', href: '#Home' },
  { label: 'about', href: '#About-me' },
  { label: 'skills', href: '#Skills' },
  { label: 'projects', href: '#Projects' },
  { label: 'contact', href: '#Contact' },
];

const Header = () => {
  const [navOpen, setNavOpen] = useState(false);

  const toggleNav = () => setNavOpen((prev) => !prev);
  const closeNav = () => setNavOpen(false);

  // lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [navOpen]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#Home" className="logo" onClick={closeNav}>
          <span className="logo-bracket">&lt;</span>
          Lateef
          <span className="logo-bracket">/&gt;</span>
          <span className="logo-cursor" aria-hidden="true" />
        </a>

        <nav className={`main-nav ${navOpen ? 'active' : ''}`}>
          <ul>
            {navItems.map((item, i) => (
              <li key={item.label}>
                <a href={item.href} onClick={closeNav}>
                  <span className="nav-index">{String(i).padStart(2, '0')}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="nav-toggle"
          onClick={toggleNav}
          aria-label="Toggle menu"
          aria-expanded={navOpen}
        >
          {navOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Header;
import React, { useState, useEffect } from 'react';
import { personalInfo } from '../config/portfolio';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <header className={`site-header${drawerOpen ? ' is-open' : ''}`}>
      <div className="nav-bar">
        <a className="t-mark" href="#home" aria-label={`${personalInfo.name}, home`}>
          {personalInfo.mark}
        </a>

        <nav className="nav-links" aria-label="Main">
          {navLinks.map((item) => (
            <a key={item.href} className="t-nav link-nav" href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-end">
          <a
            className="t-nav link-nav"
            href={personalInfo.social.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume ↗
          </a>

          <button
            type="button"
            className="menu-btn"
            aria-expanded={drawerOpen}
            aria-controls="site-drawer"
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <span className="menu-lines" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="t-mark">{drawerOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <div className="drawer" id="site-drawer" aria-hidden={!drawerOpen}>
        <div>
          <div className="drawer-inner">
            <nav className="drawer-links" aria-label="Menu">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  className="t-xl link-nav"
                  href={item.href}
                  onClick={closeDrawer}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="drawer-side">
              <p className="t-small">{personalInfo.availability}</p>
              <div className="social">
                <a
                  className="t-nav link-nav"
                  href={personalInfo.social.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeDrawer}
                >
                  Resume
                </a>
                <a
                  className="t-nav link-nav"
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeDrawer}
                >
                  GitHub
                </a>
                <a
                  className="t-nav link-nav"
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeDrawer}
                >
                  LinkedIn
                </a>
                <a
                  className="t-nav link-nav"
                  href={personalInfo.social.minecraftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeDrawer}
                >
                  Minecraft
                </a>
                <a
                  className="t-nav link-nav"
                  href={`mailto:${personalInfo.social.email}`}
                  onClick={closeDrawer}
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

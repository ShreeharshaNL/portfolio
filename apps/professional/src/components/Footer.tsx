import React, { useState } from 'react';
import { personalInfo } from '../config/portfolio';
import { Contact } from './Contact';
import { SplitWords } from './SplitWords';

export interface FooterProps {
  onNavigateToAdmin?: () => void;
}

const ArrowUpRightIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="square"
    aria-hidden="true"
  >
    <path d="M6.5 17.5 17.5 6.5M8.5 6.5h9v9" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ onNavigateToAdmin }) => {
  const [showForm, setShowForm] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="site-footer">
      <div className="wrap">
        <section className="contact-band" aria-labelledby="get-in-touch">
          <div className="contact-top">
            <h2
              id="get-in-touch"
              className="t-h2 balance"
              data-split
            >
              <SplitWords text="Get in touch" />
            </h2>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="btn btn--dark"
            >
              <span>{showForm ? 'Hide form' : 'Write a message'}</span>
              <ArrowUpRightIcon />
            </button>
          </div>

          <div className="big-email">
            <a href={`mailto:${personalInfo.social.email}`}>{personalInfo.social.email}</a>
          </div>

          {showForm && (
            <div className="pt-4">
              <Contact />
            </div>
          )}
        </section>

        <div className="foot-bar">
          <p className="t-small">© {currentYear} {personalInfo.name}</p>

          <nav className="foot-links" aria-label="Footer">
            <a className="t-nav link-nav" href="#work">Work</a>
            <a className="t-nav link-nav" href="#stack">Stack</a>
            <a className="t-nav link-nav" href="#about">About</a>
            <a
              className="t-nav link-nav"
              href={personalInfo.social.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </nav>

          <div className="foot-links">
            <a
              className="t-nav link-nav"
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="t-nav link-nav"
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="t-nav link-nav"
              href={personalInfo.social.minecraftUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Minecraft
            </a>
            <a className="t-nav link-nav" href={`mailto:${personalInfo.social.email}`}>
              Email
            </a>
          </div>

          {onNavigateToAdmin ? (
            <button
              type="button"
              onClick={onNavigateToAdmin}
              className="t-small link-nav"
            >
              Admin
            </button>
          ) : (
            <a href="/admin" className="t-small link-nav">
              Admin
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};

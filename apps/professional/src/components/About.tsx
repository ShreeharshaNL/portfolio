import React from 'react';
import { personalInfo } from '../config/portfolio';
import { SplitWords } from './SplitWords';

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

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="section sec"
      style={{ '--pt': '136px', '--pb': '136px' } as React.CSSProperties}
    >
      <div className="wrap split">
        <h2
          className="t-h2 sticky"
          data-split
          style={{ '--y': '30px', '--b': '0px' } as React.CSSProperties}
        >
          <SplitWords text="About" />
        </h2>

        <div className="flex flex-col items-start gap-10">
          <p
            className="t-statement"
            data-reveal
            style={{ '--y': '18px' } as React.CSSProperties}
          >
            {personalInfo.aboutStatement}
          </p>

          <div className="btn-row">
            <a
              className="btn btn--outline"
              href={personalInfo.social.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View resume</span>
              <ArrowUpRightIcon />
            </a>
            <a
              className="btn btn--outline"
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

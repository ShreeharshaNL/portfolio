import React from 'react';
import { personalInfo } from '../config/portfolio';
import { PanelGrid } from './PanelGrid';
import { SplitWords } from './SplitWords';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="section hero paper" aria-label="Introduction">
      <PanelGrid />
      <div aria-hidden="true" />

      <div className="hero-main">
        <div className="hero-col">
          <h1 className="hero-title t-display" aria-label={`${personalInfo.name}, ${personalInfo.role}`}>
            <span className="line" data-split data-onload style={{ '--d': '0.2s' } as React.CSSProperties}>
              <SplitWords text={personalInfo.name} />
            </span>
            <span className="line">
              <i
                className="rule"
                data-reveal
                data-onload
                style={{ '--x': '-40px', '--y': '0px', '--d': '0.48s', '--dur': '1s' } as React.CSSProperties}
              />
              <span data-split data-onload style={{ '--d': '0.35s' } as React.CSSProperties}>
                <SplitWords text="Software" />
              </span>
            </span>
            <span className="line" data-split data-onload style={{ '--d': '0.5s' } as React.CSSProperties}>
              <SplitWords text="engineer" />
            </span>
          </h1>

          <div
            className="hero-note"
            data-reveal
            data-onload
            style={{ '--y': '14px', '--d': '0.95s' } as React.CSSProperties}
          >
            <p>{personalInfo.heroNote}</p>
            <p>{personalInfo.availability}</p>
          </div>
        </div>
      </div>

      <a
        className="hero-bottom"
        href="#work"
        data-reveal
        data-onload
        style={{ '--y': '0px', '--d': '1.15s' } as React.CSSProperties}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="square"
          aria-hidden="true"
        >
          <path d="M12 3.5v17M5 13.5l7 7 7-7" />
        </svg>
        <span>Selected work below</span>
      </a>
    </section>
  );
};

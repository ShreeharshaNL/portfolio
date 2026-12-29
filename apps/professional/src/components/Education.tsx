import React from 'react';
import { milestones } from '../config/portfolio';
import { SplitWords } from './SplitWords';

export const Education: React.FC = () => {
  return (
    <section
      id="background"
      className="section sec paper"
      style={{ '--pt': '128px', '--pb': '136px' } as React.CSSProperties}
    >
      <div className="wrap">
        <div className="head-row head-row--end">
          <h2
            className="t-h2"
            data-split
            style={{ '--y': '30px', '--b': '0px' } as React.CSSProperties}
          >
            <SplitWords text="Background" />
          </h2>
          <p className="t-lead head-note">
            Information Science undergraduate at NIE Mysuru, graduating 2027.
          </p>
        </div>

        <ol className="steps mt" style={{ '--mt': '72px' } as React.CSSProperties}>
          {milestones.map((item, idx) => (
            <li
              key={item.label}
              className="step"
              data-reveal
              style={
                {
                  '--x': '-28px',
                  '--y': '0px',
                  '--d': `${(idx * 0.14).toFixed(2)}s`,
                } as React.CSSProperties
              }
            >
              <span className="t-label">{item.label}</span>
              <span className="track" aria-hidden="true">
                <span className="dot" />
                <span className="bar" />
              </span>
              <h3 className="t-h3 step-text">{item.title}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

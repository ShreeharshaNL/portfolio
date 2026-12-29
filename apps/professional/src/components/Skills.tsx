import React from 'react';
import { stackItems } from '../config/portfolio';
import { SplitWords } from './SplitWords';

export const Skills: React.FC = () => {
  return (
    <section
      id="stack"
      className="section sec"
      style={{ '--pt': '96px', '--pb': '128px' } as React.CSSProperties}
    >
      <div className="wrap split">
        <h2
          className="t-h2 sticky"
          data-split
          style={{ '--y': '30px', '--b': '0px' } as React.CSSProperties}
        >
          <SplitWords text="What I build with" />
        </h2>

        <ol className="svc-list">
          {stackItems.map((item, idx) => (
            <li
              key={item.name}
              className="svc"
              data-reveal
              style={
                {
                  '--y': '24px',
                  '--dur': '0.8s',
                  '--d': `${(idx * 0.05).toFixed(2)}s`,
                } as React.CSSProperties
              }
            >
              <span className="t-small">{String(idx + 1).padStart(2, '0')}</span>
              <h3 className="t-list">{item.name}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

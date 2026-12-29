import React from 'react';

interface SplitTextProps {
  text: string;
  startIndex?: number;
}

export const SplitWords: React.FC<SplitTextProps> = ({ text, startIndex = 0 }) => {
  const tokens = text.split(/(\s+)/);
  let wordIndex = startIndex;

  return (
    <>
      {tokens.map((token, idx) => {
        if (!token) return null;
        if (/^\s+$/.test(token)) {
          return <React.Fragment key={idx}>{token}</React.Fragment>;
        }
        const i = wordIndex++;
        return (
          <span
            key={idx}
            className="w"
            style={{ '--i': i } as React.CSSProperties}
          >
            {token}
          </span>
        );
      })}
    </>
  );
};

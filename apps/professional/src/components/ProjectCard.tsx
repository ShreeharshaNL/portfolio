import React from 'react';
import { ProjectItem } from '../types';

interface ProjectCardProps {
  project: ProjectItem;
  wide?: boolean;
  delay?: number;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  wide = false,
  delay = 0,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className={`card${wide ? ' card--wide' : ''}`}
      data-reveal
      style={{ '--y': '56px', '--dur': '1s', '--d': `${delay}s` } as React.CSSProperties}
    >
      <div className="card-media">
        <img
          src={project.image}
          alt={`${project.title} — ${project.sector}`}
          loading="eager"
          style={project.id === 'labelwise' ? { objectPosition: 'center' } : undefined}
        />
        <span className="corner" aria-hidden="true" />
      </div>
      <div className="card-text">
        <h3 className="t-h3">{project.title}</h3>
        <span className="t-h3 card-sector">{project.sector}</span>
      </div>
    </button>
  );
};

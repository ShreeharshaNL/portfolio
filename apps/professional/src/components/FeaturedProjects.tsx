import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { projectsData } from '../config/portfolio';
import { ProjectCard } from './ProjectCard';
import { ProjectItem } from '../types';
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

export const FeaturedProjects: React.FC = () => {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected]);

  // 5 items: 1st wide, then 2-up pairs so grid has no orphan cell
  const isWide = (idx: number, total: number) => {
    if (total === 5) return idx === 0;
    return idx % 3 === 0;
  };

  return (
    <section
      id="work"
      className="section sec"
      style={{ '--pt': '136px', '--pb': '104px' } as React.CSSProperties}
    >
      <div className="wrap">
        <h2
          className="t-xl"
          data-split
          style={{ '--y': '40px', '--b': '0px' } as React.CSSProperties}
        >
          <SplitWords text="Selected work" />
        </h2>

        <div className="work-list mt" style={{ '--mt': '56px' } as React.CSSProperties}>
          {projectsData.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              wide={isWide(idx, projectsData.length)}
              delay={idx % 2 === 1 && !isWide(idx, projectsData.length) ? 0.08 : 0}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          style={{ backgroundColor: 'rgba(20, 20, 20, 0.55)', backdropFilter: 'blur(4px)' }}
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-10"
            style={{ backgroundColor: 'var(--white)', color: 'var(--ink)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 p-2 transition-colors hover:text-signal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="card-media mb-6">
              <img src={selected.image} alt={selected.title} />
            </div>

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-3">
              <h3 id="project-modal-title" className="t-h3">
                {selected.title}
              </h3>
              <span className="t-small">{selected.sector}</span>
            </div>

            <p className="t-body mb-5">{selected.description}</p>

            <p className="t-small mb-7">
              {selected.technologies.join(' · ')}
            </p>

            <div className="btn-row">
              <a
                href={selected.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--dark"
              >
                <span>Visit {selected.subdomain}</span>
                <ArrowUpRightIcon />
              </a>

              {selected.githubUrl && (
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

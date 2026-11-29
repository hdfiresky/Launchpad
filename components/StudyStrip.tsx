import React from 'react';
import type { Project } from '../data/projects';
import { ProjectMetrics } from './ProjectMetrics';
import { ProjectVisual } from './ProjectVisual';
import { studyLink } from '../routing';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';

interface StudyCellProps {
  project: Project;
  edge: string;
  onOpen: (id: string) => void;
}

/**
 * A feature or compact study inside a three-up strip. The whole cell opens the
 * dossier through one overlay control, so nothing nests.
 */
const StudyCell: React.FC<StudyCellProps> = ({ project, edge, onOpen }) => (
  <article
    className={`cell group relative flex flex-col border-hairline p-5 dark:border-night-line sm:p-6 3xl:p-8 ${edge}`}
  >
    <a
      {...studyLink(project.id, onOpen)}
      aria-label={`Read the ${project.title} case study`}
      className="absolute inset-0 z-10"
    />

    <div className="flex items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted dark:text-night-muted 3xl:text-[12px]">
      <span className="truncate">{project.kicker}</span>
      <span className="shrink-0">{project.year}</span>
    </div>

    <h4 className="mt-2.5 font-display text-[1.45rem] font-medium leading-[1.1] tracking-[-0.02em] text-ink dark:text-bone 3xl:text-[1.65rem]">
      {project.title}
    </h4>

    <p className="mt-2 min-h-[2lh] max-w-[38ch] text-[12.5px] leading-[1.6] text-muted dark:text-night-muted 3xl:text-[13.5px]">
      {project.tagline}
    </p>

    <ProjectMetrics metrics={project.metrics} size="sm" columns={2} className="mt-5" />

    <div className="flex grow flex-col pt-6">
      {/* The plate fills whatever band the row gives it, so the three drawings
          share a top edge instead of leaving a hole under the metrics. */}
      {project.visual ? (
        <div className="flex grow flex-col pb-5">
          <ProjectVisual kind={project.visual} />
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/80 dark:text-bone/80 3xl:text-[12px]">
        <span className="border-b border-transparent pb-0.5 transition-colors duration-300 group-hover:border-accent group-hover:text-accent dark:group-hover:border-night-accent dark:group-hover:text-night-accent">
          Read case study
        </span>
        <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent dark:text-night-muted dark:group-hover:text-night-accent" />
      </div>
    </div>
  </article>
);

interface StudyStripProps {
  projects: Project[];
  onOpen: (id: string) => void;
}

/** Three studies sharing one border, divided by hairlines. One per row until
 *  there is room for three plates wide enough to carry their labels. */
export const StudyStrip: React.FC<StudyStripProps> = ({ projects, onOpen }) => (
  <div className="grid border border-hairline bg-surface/40 dark:border-night-line dark:bg-night-surface/30 xl:grid-cols-3">
    {projects.map((project, index) => (
      <StudyCell
        key={project.id}
        project={project}
        onOpen={onOpen}
        edge={index === 0 ? '' : 'border-t xl:border-l xl:border-t-0'}
      />
    ))}
  </div>
);

import React from 'react';
import type { Project } from '../data/projects';
import { ProjectMetrics } from './ProjectMetrics';
import { ProjectVisual } from './ProjectVisual';
import { DevicePlate } from './DevicePlate';
import { studyLink } from '../routing';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';

/** My own descriptions of what each lead figure shows. */
const FIGURE_CAPTIONS: Record<string, string> = {
  zenith: 'One screen of the Android build.',
  dramaverse: 'Catalogue, filters, and the 5,759-title result count.',
  platform: 'Two ways in, five steps, one way back.',
};

/** A second plate, where the study has a cover and a drawing. */
const DETAIL_CAPTIONS: Record<string, string> = {
  citadel: 'Salt and ciphertext cross the wire; the passphrase and the master key stay.',
};

const linkLabel: Record<string, string> = {
  live: 'Live',
  source: 'Source',
  docs: 'Docs',
};

/** Portrait covers are phone screens; they get a device frame and their own layout. */
export const isPortraitCover = (project: Project): boolean =>
  !!project.cover && project.cover.height > project.cover.width;

interface LeadStudyProps {
  project: Project;
  index: number;
  flip: boolean;
  onOpen: (id: string) => void;
}

/** Kicker, year, title, argument, receipts, and the two ways out. */
const Argument: React.FC<{ project: Project; onOpen: (id: string) => void }> = ({
  project,
  onOpen,
}) => (
  <>
    <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted 3xl:text-[12px]">
      <span>{project.kicker}</span>
      <span>{project.year}</span>
    </div>

    <h3 className="mt-4 font-display text-[clamp(2.1rem,3.6vw,4rem)] font-medium leading-[1.0] tracking-[-0.03em] text-ink dark:text-bone 3xl:text-[4.5rem]">
      {project.title}
    </h3>

    <p className="mt-3 max-w-[40ch] font-display text-[1.05rem] italic leading-[1.45] text-ink/75 dark:text-bone/75 3xl:text-[1.15rem]">
      {project.tagline}
    </p>

    <p className="mt-4 max-w-[54ch] text-[13.5px] leading-[1.7] text-muted dark:text-night-muted 3xl:text-[14.5px]">
      {project.summary}
    </p>

    <ProjectMetrics metrics={project.metrics} className="mt-6" />

    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
      <a
        {...studyLink(project.id, onOpen)}
        aria-label={`Read the ${project.title} case study`}
        className="tap-block group inline-flex h-11 items-center gap-2 bg-accent px-4 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-accent/90 active:bg-accent/80 dark:bg-night-accent dark:text-night dark:hover:bg-night-accent/90 dark:active:bg-night-accent/80"
      >
        Read case study
        <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>

      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} (opens in a new tab)`}
          className="tap-block group inline-flex h-11 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:text-ink dark:text-night-muted dark:hover:text-bone"
        >
          {linkLabel[link.kind] ?? link.label}
          <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      ))}
    </div>
  </>
);

const FigureNote: React.FC<{ figure: string; caption: string; meta?: string }> = ({
  figure,
  caption,
  meta,
}) => (
  <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-balance font-mono text-[12px] uppercase leading-relaxed tracking-[0.06em] text-muted dark:text-night-muted 3xl:text-[13px]">
    <span>
      <span className="text-jade dark:text-night-jade">{figure}</span> — {caption}
    </span>
    {meta ? <span className="hidden shrink-0 sm:inline">{meta}</span> : null}
  </figcaption>
);

/**
 * A lead study: figure on one side, the argument on the other, alternating so
 * the section reads as a spread rather than a list. The flagship pairs its
 * phone screen with a full-width drawing underneath.
 */
export const LeadStudy: React.FC<LeadStudyProps> = ({ project, index, flip, onOpen }) => {
  const figureNumber = `Fig. ${String(index).padStart(2, '0')}`;
  const flagship = isPortraitCover(project) && !!project.visual && !!project.cover;

  if (flagship && project.cover) {
    return (
      <article className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">
        <figure
          className={`mx-auto w-full max-w-[286px] sm:max-w-[310px] ${
            flip ? 'lg:order-3 lg:col-span-4 lg:col-start-9' : 'lg:order-1 lg:col-span-4'
          } lg:mx-0 lg:max-w-[330px] 3xl:max-w-[380px]`}
        >
          <DevicePlate cover={project.cover} />
          <FigureNote
            figure={figureNumber}
            caption={FIGURE_CAPTIONS[project.id] ?? project.kicker}
          />
        </figure>

        <div
          className={`${
            flip ? 'lg:order-2 lg:col-span-7' : 'lg:order-2 lg:col-span-7 lg:col-start-6'
          }`}
        >
          <Argument project={project} onOpen={onOpen} />
        </div>

        <figure className="lg:order-3 lg:col-span-12 lg:mt-2">
          <ProjectVisual kind={project.visual!} variant="page" />
          <FigureNote
            figure={`${figureNumber}b`}
            caption={DETAIL_CAPTIONS[project.visual!] ?? 'Diagram of the shipped system.'}
            meta={project.year}
          />
        </figure>
      </article>
    );
  }

  const figure = project.cover ? (
    <div className="border border-hairline bg-surface/60 p-2 dark:border-night-line dark:bg-night-surface/40 3xl:p-3">
      <img
        src={project.cover.src}
        alt={project.cover.alt}
        width={project.cover.width}
        height={project.cover.height}
        loading="lazy"
        decoding="async"
        className="block w-full border border-hairline/70 dark:border-night-line/70"
      />
    </div>
  ) : project.visual ? (
    <ProjectVisual kind={project.visual} variant="page" />
  ) : null;

  return (
    <article className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
      {figure ? (
        <figure className={flip ? 'lg:order-2 lg:col-span-7' : 'lg:col-span-7'}>
          {figure}
          <FigureNote
            figure={figureNumber}
            caption={FIGURE_CAPTIONS[project.id] ?? project.kicker}
            meta={project.cover ? `${project.cover.width}×${project.cover.height}` : project.year}
          />
        </figure>
      ) : null}

      <div
        className={
          flip
            ? figure
              ? 'lg:order-1 lg:col-span-5'
              : 'lg:col-span-12'
            : figure
              ? 'lg:col-span-5'
              : 'lg:col-span-12'
        }
      >
        <Argument project={project} onOpen={onOpen} />
      </div>
    </article>
  );
};

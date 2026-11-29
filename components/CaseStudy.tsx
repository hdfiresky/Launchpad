import React, { useEffect, useRef } from 'react';
import { PROJECTS, type Project } from '../data/projects';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { ProjectMetrics } from './ProjectMetrics';
import { ProjectVisual } from './ProjectVisual';
import { DevicePlate } from './DevicePlate';
import { isPortraitCover } from './LeadStudy';
import { CloseIcon } from './icons/CloseIcon';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';

const linkLabel: Record<string, string> = {
  live: 'Live',
  source: 'Source',
  docs: 'Docs',
};

const Block: React.FC<{ index: string; label: string; children: React.ReactNode }> = ({
  index,
  label,
  children,
}) => (
  <section className="grid gap-3 border-t border-hairline py-8 dark:border-night-line lg:grid-cols-12 lg:gap-10 lg:py-10">
    <h3 className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-muted dark:text-night-muted lg:col-span-3 3xl:text-[12px]">
      <span className="text-ink dark:text-bone">{index}</span> — {label}
    </h3>
    <div className="lg:col-span-9">{children}</div>
  </section>
);

interface CaseStudyProps {
  project: Project | null;
  onClose: () => void;
  onSelect: (id: string) => void;
  /**
   * Set only for the static study pages: there is no JavaScript to run
   * `onClose`, so the route back to the index is a real anchor. The
   * interactive dossier leaves it unset and keeps its close button.
   */
  homeHref?: string;
}

/**
 * The dossier: a full-screen reading surface rather than a modal. Sticky top
 * bar for orientation, one measured column for the argument, and the previous
 * and next study at the foot.
 */
export const CaseStudy: React.FC<CaseStudyProps> = ({ project, onClose, onSelect, homeHref }) => {
  const panelRef = useModalBehavior<HTMLDivElement>(!!project, onClose);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project?.id]);

  if (!project) return null;

  const position = PROJECTS.findIndex((entry) => entry.id === project.id);
  const previous = PROJECTS[(position - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(position + 1) % PROJECTS.length];
  const titleId = `case-${project.id}-title`;
  const headerLinks = project.links.filter((link) => link.kind === 'live' || link.kind === 'source');

  return (
    <div className="fixed inset-0 z-[80] bg-paper dark:bg-night">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="fade-in flex h-[100dvh] w-full flex-col focus-visible:outline-none"
      >
        <header className="relative z-20 shrink-0 border-b border-hairline bg-paper/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl dark:border-night-line dark:bg-night/95">
          <div className="mx-auto flex w-full max-w-[1200px] items-center gap-3 px-4 py-2.5 sm:gap-5 sm:px-8 sm:py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted">
                {project.kicker} · {project.year}
              </p>
              <h2
                id={titleId}
                className="mt-0.5 truncate font-display text-[17px] font-medium leading-tight tracking-[-0.01em] text-ink dark:text-bone sm:text-[20px] 3xl:text-[22px]"
              >
                {project.title}
              </h2>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {homeHref ? (
                <a
                  href={homeHref}
                  className="tap-block inline-flex h-9 items-center border border-hairline px-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-ink/30 hover:text-ink dark:border-night-line dark:text-night-muted dark:hover:border-bone/35 dark:hover:text-bone"
                >
                  All work
                </a>
              ) : null}

              {headerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (opens in a new tab)`}
                  className="tap-block hidden h-9 items-center gap-1.5 border border-hairline px-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-ink/30 hover:text-ink dark:border-night-line dark:text-night-muted dark:hover:border-bone/35 dark:hover:text-bone sm:inline-flex"
                >
                  {linkLabel[link.kind] ?? link.label}
                  <ArrowUpRightIcon className="h-3 w-3" />
                </a>
              ))}

              {homeHref ? null : (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="tap flex h-9 w-9 items-center justify-center rounded-[2px] border border-hairline text-muted transition-colors duration-200 hover:border-ink/30 hover:text-ink active:bg-ink/10 dark:border-night-line dark:text-night-muted dark:hover:border-bone/35 dark:hover:text-bone dark:active:bg-bone/10"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </header>

        <div ref={scrollRef} className="relative flex-1 overflow-y-auto overscroll-contain">
          <div className="mx-auto w-full max-w-[1180px] px-4 pb-[max(4rem,env(safe-area-inset-bottom))] pt-7 sm:px-8 sm:pt-9">
            <div className="grid gap-7 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-12">
              <div className={project.cover || project.visual ? 'lg:col-span-5' : 'lg:col-span-12'}>
                <p className="max-w-[40ch] font-display text-[clamp(1.35rem,2.4vw,2rem)] italic leading-[1.3] text-ink/85 dark:text-bone/85">
                  {project.tagline}
                </p>

                <p className="mt-4 max-w-[60ch] text-[14.5px] leading-[1.75] text-muted dark:text-night-muted sm:text-[15px] 3xl:text-[16px]">
                  {project.summary}
                </p>

                <ProjectMetrics metrics={project.metrics} columns={2} className="mt-7" />
              </div>

              {project.cover || project.visual ? (
                <figure className="lg:col-span-7">
                  {project.cover ? (
                    isPortraitCover(project) ? (
                      <div className="mx-auto w-full max-w-[280px] sm:max-w-[300px] 3xl:max-w-[340px]">
                        <DevicePlate cover={project.cover} />
                      </div>
                    ) : (
                      <div className="border border-hairline bg-surface/60 p-2 dark:border-night-line dark:bg-night-surface/40">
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
                    )
                  ) : (
                    <div className="mx-auto max-w-[720px] lg:max-w-none">
                      <ProjectVisual kind={project.visual!} variant="page" />
                    </div>
                  )}
                  <figcaption className="mt-2.5 text-balance font-mono text-[12px] uppercase leading-relaxed tracking-[0.06em] text-muted dark:text-night-muted 3xl:text-[13px]">
                    {project.cover
                      ? isPortraitCover(project)
                        ? 'One screen of the Android build.'
                        : 'Screenshot from the live app.'
                      : 'Diagram of the shipped system.'}
                  </figcaption>
                </figure>
              ) : null}
            </div>

            {project.cover && project.visual ? (
              <figure className="mt-9 lg:mt-12">
                <ProjectVisual kind={project.visual} variant="page" />
                <figcaption className="mt-2.5 text-balance font-mono text-[12px] uppercase leading-relaxed tracking-[0.06em] text-muted dark:text-night-muted 3xl:text-[13px]">
                  <span className="text-jade dark:text-night-jade">Fig. 02</span> — The vault: what
                  crosses the wire, and what cannot.
                </figcaption>
              </figure>
            ) : null}

            <div className="mt-10 lg:mt-14">
              <Block index="01" label="The problem">
              <p className="max-w-[72ch] text-[15px] leading-[1.78] text-ink/80 dark:text-bone/80 sm:text-[15.5px]">
                {project.problem}
              </p>
            </Block>

            <Block index="02" label="The approach">
              <p className="max-w-[72ch] text-[15px] leading-[1.78] text-ink/80 dark:text-bone/80 sm:text-[15.5px]">
                {project.approach}
              </p>
            </Block>

            <Block index="03" label="Engineering notes">
              <ol className="space-y-7">
                {project.highlights.map((highlight, index) => (
                  <li
                    key={highlight.title}
                    className="grid gap-1.5 sm:grid-cols-[2.2rem_minmax(0,1fr)] sm:gap-4"
                  >
                    <span className="font-mono text-[11px] tabular-nums leading-relaxed tracking-[0.1em] text-jade dark:text-night-jade">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 className="text-[15px] font-medium leading-snug text-ink dark:text-bone">
                        {highlight.title}
                      </h4>
                      <p className="mt-1.5 max-w-[68ch] text-[14px] leading-[1.75] text-muted dark:text-night-muted">
                        {highlight.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>

            <Block index="04" label="Stack">
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="border border-hairline px-2 py-[3px] font-mono text-[11px] leading-tight text-muted dark:border-night-line dark:text-night-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {project.note ? (
                <p className="mt-5 max-w-[62ch] border-l-2 border-jade/50 pl-3.5 text-[12.5px] italic leading-relaxed text-muted dark:border-night-jade/50 dark:text-night-muted">
                  {project.note}
                </p>
              ) : null}
            </Block>

            <Block index="05" label="Links">
              <div className="flex flex-wrap gap-2.5">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} (opens in a new tab)`}
                    className={
                      link.kind === 'live'
                        ? 'tap-block group inline-flex h-11 items-center gap-2 bg-accent px-4 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-accent/90 active:bg-accent/80 dark:bg-night-accent dark:text-night dark:hover:bg-night-accent/90'
                        : 'tap-block group inline-flex h-11 items-center gap-2 border border-hairline px-4 text-[13px] text-ink transition-colors duration-300 hover:border-accent hover:text-accent active:bg-ink/[0.05] dark:border-night-line dark:text-bone dark:hover:border-night-accent dark:hover:text-night-accent dark:active:bg-bone/10'
                    }
                  >
                    {link.label}
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </Block>
            </div>

            <nav aria-label="More case studies" className="mt-2 grid border-t border-hairline dark:border-night-line sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onSelect(previous.id)}
                className="group border-b border-hairline py-6 pr-6 text-left transition-colors duration-200 hover:bg-accent/[0.03] dark:border-night-line dark:hover:bg-night-accent/[0.05] sm:border-b-0 sm:border-r"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted">
                  ← Previous
                </span>
                <span className="mt-1 block font-display text-[1.3rem] leading-tight tracking-[-0.01em] text-ink transition-colors duration-200 group-hover:text-accent dark:text-bone dark:group-hover:text-night-accent">
                  {previous.title}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelect(next.id)}
                className="group py-6 text-left transition-colors duration-200 hover:bg-accent/[0.03] dark:hover:bg-night-accent/[0.05] sm:pl-6 sm:text-right"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted">
                  Next →
                </span>
                <span className="mt-1 block font-display text-[1.3rem] leading-tight tracking-[-0.01em] text-ink transition-colors duration-200 group-hover:text-accent dark:text-bone dark:group-hover:text-night-accent">
                  {next.title}
                </span>
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

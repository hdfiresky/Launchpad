import React from 'react';
import { SectionMarker } from './SectionMarker';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';
import { APPS, spellCountTitle } from '../constants';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

const releases =
  PROJECTS.find((project) => project.id === 'platform')?.metrics.find(
    (metric) => metric.label === 'Releases shipped',
  )?.value ?? '84';

const META: ReadonlyArray<{ term: string; value: string }> = [
  { term: 'Built with', value: 'React · Vite · Tailwind' },
  { term: 'Set in', value: 'Fraunces · Inter · JetBrains Mono' },
  { term: 'Deployed by', value: 'Symlink swap · rollback.sh' },
];

const year = new Date().getFullYear();

/** 04 — Colophon: the story of the build, then the cropped signature. */
export const Footer: React.FC = () => (
  <footer
    id="colophon"
    className="relative z-10 overflow-hidden border-t border-hairline dark:border-night-line"
  >
    <div className="shell pt-12 lg:pt-16">
      <SectionMarker number="04" label="Colophon" trailing={`${APPS.length} apps`} />

      <div className="grid gap-10 pb-10 pt-8 lg:grid-cols-12 lg:gap-8 lg:pb-14 lg:pt-10 3xl:pb-16">
        <div className="lg:col-span-7">
          <p className="max-w-[46ch] font-display text-[clamp(1.35rem,2.3vw,2.9rem)] leading-[1.34] tracking-[-0.012em] text-ink dark:text-bone">
            {spellCountTitle(APPS.length)} apps, {releases} releases, one release script.
          </p>
          <p className="mt-5 max-w-[48ch] text-[13px] leading-[1.7] text-muted dark:text-night-muted">
            This page is part of the same monorepo, and it goes out through the script described
            above.
          </p>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <dl className="border-t border-hairline pt-4 dark:border-night-line">
            {META.map((row) => (
              <div
                key={row.term}
                className="flex items-baseline justify-between gap-6 border-b border-hairline/70 py-2 dark:border-night-line/70 3xl:py-2.5"
              >
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted dark:text-night-muted 3xl:text-[10px]">
                  {row.term}
                </dt>
                <dd className="text-right font-mono text-[10.5px] tracking-[0.02em] text-ink/80 dark:text-bone/80 3xl:text-[11.5px]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`mailto:${PROFILE.email}`}
              className="tap-block inline-flex items-center text-[12.5px] text-ink dark:text-bone"
            >
              <span className="border-b border-ink/20 pb-1 transition-colors duration-300 hover:border-accent hover:text-accent dark:border-bone/25 dark:hover:border-night-accent dark:hover:text-night-accent">
                Email
              </span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-block group inline-flex items-center gap-1.5 text-[12.5px] text-ink dark:text-bone"
            >
              <span className="border-b border-ink/20 pb-1 transition-colors duration-300 group-hover:border-accent group-hover:text-accent dark:border-bone/25 dark:group-hover:border-night-accent dark:group-hover:text-night-accent">
                GitHub
              </span>
              <span className="font-mono text-[10px] tracking-[0.02em] text-muted dark:text-night-muted">
                @{PROFILE.handle}
              </span>
              <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="#top"
              className="tap-block group inline-flex items-center gap-1.5 text-[12.5px] text-ink dark:text-bone"
            >
              <span className="border-b border-ink/20 pb-1 transition-colors duration-300 group-hover:border-accent group-hover:text-accent dark:border-bone/25 dark:group-hover:border-night-accent dark:group-hover:text-night-accent">
                Back to top
              </span>
              <span aria-hidden="true" className="font-mono transition-transform duration-300 group-hover:-translate-y-0.5">
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-hairline py-4 font-mono text-[8.5px] uppercase tracking-[0.18em] text-muted dark:border-night-line dark:text-night-muted">
        <span>
          {PROFILE.handle} · {PROFILE.role}
        </span>
        <span>{year}</span>
      </div>
    </div>

    <div aria-hidden="true" className="gutter pointer-events-none select-none overflow-hidden">
      <div className="translate-y-[11%] font-display text-[clamp(3rem,14vw,12rem)] font-medium leading-[0.82] tracking-[-0.05em] text-ink/[0.075] dark:text-bone/[0.09] lg:text-[clamp(3rem,10.5vw,11rem)]">
        {PROFILE.nameLines.map((line, index) => (
          <span
            key={line}
            className={`block whitespace-nowrap ${
              index === 1 ? 'pl-[14%] lg:pl-[20%]' : index === 2 ? 'pl-[30%] lg:pl-[40%]' : ''
            }`}
          >
            {line}
          </span>
        ))}
      </div>
    </div>
  </footer>
);

import React from 'react';
import { HeroPlate } from './HeroPlate';
import { NowStrip } from './NowStrip';
import { ArrowDownIcon } from './icons/ArrowDownIcon';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';
import { PROFILE } from '../data/profile';

interface HeroProps {
  onOpenStudy: (id: string) => void;
}

/**
 * The name is the statement: three lines of display type, set flush left, with
 * the claim beneath it. Beside them, one whole app screen — the flagship, framed
 * to its own shape and running the height of the first screen, so the page opens
 * with a working thing rather than a list of them.
 *
 * Order: role, name, claim, plate, copy. Below `lg` that is one column, claim
 * above the screen so a phone reads what this is before it scrolls. From `lg`
 * the plate is taken out of the flow and pinned to the grid's right edge at a
 * viewport height, so it hangs below the buttons without stretching the rows.
 */
export const Hero: React.FC<HeroProps> = ({ onOpenStudy }) => (
  <section className="shell relative pb-12 pt-6 sm:pt-16 lg:pb-16 lg:pt-20 3xl:pt-24">
    <div
      className="relative grid gap-6 lg:min-h-[var(--plate-h)] lg:grid-cols-12 lg:content-start lg:gap-x-8 lg:gap-y-0 xl:gap-x-12 3xl:gap-x-16"
      style={{ '--plate-h': 'clamp(620px, 80svh, 880px)' } as React.CSSProperties}
    >
      <div className="lg:col-span-8 lg:row-start-1">
        <p
          className="rise flex flex-col gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5 sm:tracking-[0.2em]"
          style={{ animationDelay: '40ms' }}
        >
          <span className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-jade dark:bg-night-jade"
            />
            {PROFILE.role} · Problembuddy
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="whitespace-nowrap pl-[1.05rem] sm:pl-0">{PROFILE.location}</span>
        </p>

        <h1
          className="rise mt-6 font-display text-[clamp(3.4rem,7.4vw,8.75rem)] font-medium leading-[0.84] tracking-[-0.045em] text-ink dark:text-bone 4xl:text-[12rem]"
          style={{ animationDelay: '90ms' }}
        >
          {PROFILE.nameLines.map((line, index) => (
            <span
              key={line}
              className={`block ${index === 2 ? 'text-ink/90 dark:text-bone/90' : ''}`}
            >
              {line}
            </span>
          ))}
        </h1>
      </div>

      <div className="lg:col-span-8 lg:row-start-2 lg:mt-6">
        <p
          className="rise max-w-[20rem] font-display text-[clamp(1.15rem,1.9vw,1.75rem)] italic leading-[1.32] tracking-[-0.01em] text-ink/80 dark:text-bone/80 sm:max-w-[46rem]"
          style={{ animationDelay: '170ms' }}
        >
          {PROFILE.headline.map((line, index) => (
            <span key={line}>
              {index > 0 ? ' ' : ''}
              <span className="whitespace-nowrap">{line}</span>
            </span>
          ))}
        </p>
      </div>

      <HeroPlate onOpenStudy={onOpenStudy} />

      <div className="lg:col-span-8 lg:row-start-3 lg:mt-5">
        <p
          className="rise max-w-[33rem] text-[15.5px] leading-[1.65] text-muted dark:text-night-muted sm:max-w-[35rem] sm:text-[16.5px] 2xl:text-[18px] 3xl:max-w-[40rem] 3xl:text-[19px]"
          style={{ animationDelay: '210ms' }}
        >
          {PROFILE.intro}
        </p>

        <div
          className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          style={{ animationDelay: '250ms' }}
        >
          <a
            href="#work"
            className="tap-block group inline-flex h-12 items-center justify-center gap-2.5 bg-ink px-5 text-[13.5px] font-medium leading-none text-paper transition-colors duration-300 hover:bg-accent active:bg-accent/90 dark:bg-bone dark:text-night dark:hover:bg-night-accent dark:active:bg-night-accent/90"
          >
            Read selected work
            <ArrowDownIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#toolkit"
            className="tap-block group inline-flex h-12 items-center justify-center gap-2.5 border border-ink/20 px-5 text-[13.5px] font-medium leading-none text-ink transition-colors duration-300 hover:border-accent hover:text-accent active:bg-ink/[0.06] dark:border-bone/20 dark:text-bone dark:hover:border-night-accent dark:hover:text-night-accent dark:active:bg-bone/10"
          >
            Open the toolkit
            <ArrowDownIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-block group inline-flex h-12 items-center gap-2 px-1 text-[13.5px] text-ink dark:text-bone"
          >
            <span className="border-b border-ink/25 pb-1 transition-colors duration-300 group-hover:border-accent group-hover:text-accent dark:border-bone/30 dark:group-hover:border-night-accent dark:group-hover:text-night-accent">
              GitHub
            </span>
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>

    <NowStrip />
  </section>
);

export default Hero;

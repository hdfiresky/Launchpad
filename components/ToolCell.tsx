import React from 'react';
import type { AppDefinition } from '../types';
import { APPS, CATEGORY_LABELS, formatIndex } from '../constants';
import { PROFILE } from '../data/profile';
import { InfoIcon } from './icons/InfoIcon';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';

export interface CellEdgeProps {
  /** Pre-computed border classes from the sheet's column maths. */
  edge: string;
}

interface ToolCellProps extends CellEdgeProps {
  app: AppDefinition;
  /** One-based position in the full index. */
  index: number;
  onInfo: (app: AppDefinition) => void;
  delay: number;
}

/**
 * One cell of the index sheet. The whole cell is a launch target via an
 * overlay link; the info button sits above it in the stacking order so the
 * two controls never nest.
 */
export const ToolCell: React.FC<ToolCellProps> = ({ app, index, onInfo, delay, edge }) => (
  <article
    className={`cell rise group relative flex flex-col border-hairline transition-colors duration-300 hover:bg-accent/[0.035] active:bg-accent/[0.06] dark:border-night-line dark:hover:bg-night-accent/[0.06] dark:active:bg-night-accent/10 ${edge}`}
    style={{ animationDelay: `${delay}ms` }}
  >
    <a href={app.href} className="cell-link absolute inset-0 z-10" aria-label={`Launch ${app.title}`} />

    <div className="relative flex h-full flex-col p-5 sm:p-6 3xl:p-8 4xl:p-9">
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono text-[11px] leading-none tabular-nums tracking-[0.08em] text-muted dark:text-night-muted 3xl:text-[12px]">
          {formatIndex(index)}
        </span>
        <button
          type="button"
          onClick={() => onInfo(app)}
          aria-label={`Details for ${app.title}`}
          className="tap -mr-1.5 -mt-1.5 flex h-7 w-7 items-center justify-center rounded-[2px] text-muted transition-colors duration-200 hover:bg-ink/[0.06] hover:text-ink active:bg-ink/10 dark:text-night-muted dark:hover:bg-bone/10 dark:hover:text-bone dark:active:bg-bone/15"
        >
          <InfoIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex h-12 w-12 items-center justify-center overflow-hidden rounded-[3px] border border-black/[0.07] bg-[#FBF8F2] shadow-[inset_0_1px_2px_rgba(26,23,33,0.06)] 3xl:mt-5 3xl:h-14 3xl:w-14 4xl:h-16 4xl:w-16">
        <img
          src={app.iconUrl}
          alt=""
          width={32}
          height={32}
          loading="lazy"
          decoding="async"
          className="h-8 w-8 object-contain 3xl:h-10 3xl:w-10 4xl:h-11 4xl:w-11"
        />
      </div>

      <h3 className="mt-4 text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink dark:text-bone 3xl:mt-5 3xl:text-[19px] 4xl:text-[21px]">
        {app.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-muted dark:text-night-muted 3xl:text-[13.5px] 3xl:leading-[1.6] 4xl:text-[14.5px]">
        {app.description}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5 3xl:pt-7">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted 3xl:text-[12px]">
          {CATEGORY_LABELS[app.category]}
        </span>
        <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent dark:text-night-muted dark:group-hover:text-night-accent 3xl:h-4 3xl:w-4" />
      </div>
    </div>
  </article>
);

interface ContactCellProps extends CellEdgeProps {
  /** How many tracks the cell has to cover to close the row. */
  span: number;
}

/**
 * The sheet's closing slot: a contact card rather than a decorative end cap,
 * sized to complete whatever the column count leaves open.
 */
export const ContactCell: React.FC<ContactCellProps> = ({ edge, span }) => (
  <article
    className={`cell rise relative flex flex-col border-hairline bg-accent/[0.022] dark:border-night-line dark:bg-night-accent/[0.035] ${edge}`}
    style={{ gridColumn: `span ${span}` }}
  >
    <div className="flex h-full flex-col p-5 sm:p-6 3xl:p-8 4xl:p-9">
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono text-[11px] leading-none tracking-[0.08em] text-muted dark:text-night-muted 3xl:text-[12px]">
          —
        </span>
        <span className="font-mono text-[8.5px] uppercase leading-none tracking-[0.16em] text-jade dark:text-night-jade 3xl:text-[9px]">
          Contact
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h3 className="font-display text-[clamp(1.5rem,2.2vw,2.1rem)] italic leading-[1.15] text-ink dark:text-bone">
            Say hello.
          </h3>
          <p className="mt-2 max-w-[40ch] text-[12.5px] leading-[1.6] text-muted dark:text-night-muted">
            Questions about any of this, or a project of your own. Same inbox as everything here.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={`mailto:${PROFILE.email}`}
            className="tap-block inline-flex h-11 items-center gap-2 bg-ink px-4 text-[12.5px] font-medium text-paper transition-colors duration-300 hover:bg-accent active:bg-accent/90 dark:bg-bone dark:text-night dark:hover:bg-night-accent dark:active:bg-night-accent/90"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-block group inline-flex h-11 items-center gap-2 border border-ink/20 px-4 text-[12.5px] text-ink transition-colors duration-300 hover:border-accent hover:text-accent active:bg-ink/[0.06] dark:border-bone/20 dark:text-bone dark:hover:border-night-accent dark:hover:text-night-accent dark:active:bg-bone/10"
          >
            GitHub
            <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted 3xl:pt-8">
        {APPS.length} tools · one origin
      </div>
    </div>
  </article>
);

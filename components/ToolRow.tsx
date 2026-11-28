import React from 'react';
import type { AppDefinition } from '../types';
import { CATEGORY_LABELS, formatIndex } from '../constants';
import { InfoIcon } from './icons/InfoIcon';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';

interface ToolRowProps {
  app: AppDefinition;
  index: number;
  onInfo: (app: AppDefinition) => void;
  delay: number;
}

/** A single row of the list view, aligned to the shared column header. */
export const ToolRow: React.FC<ToolRowProps> = ({ app, index, onInfo, delay }) => (
  <article
    className="cell rise group relative border-b border-hairline transition-colors duration-300 last:border-b-0 hover:bg-accent/[0.035] active:bg-accent/[0.06] dark:border-night-line dark:hover:bg-night-accent/[0.06] dark:active:bg-night-accent/10"
    style={{ animationDelay: `${delay}ms` }}
  >
    <a href={app.href} className="cell-link absolute inset-0 z-10" aria-label={`Launch ${app.title}`} />

    <div className="relative grid grid-cols-[1.6rem_32px_minmax(0,1fr)_2rem] items-center gap-3 px-3 py-3 sm:grid-cols-[2rem_36px_minmax(0,1fr)_2.25rem] sm:gap-4 sm:px-4 md:grid-cols-[2.5rem_40px_minmax(0,1fr)_8.5rem_6rem] md:py-3.5 3xl:grid-cols-[3rem_52px_minmax(0,1fr)_11rem_8rem] 3xl:px-6 3xl:py-5">
      <span className="font-mono text-[11px] leading-none tabular-nums tracking-[0.08em] text-muted dark:text-night-muted 3xl:text-[12px]">
        {formatIndex(index)}
      </span>

      <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-[2px] border border-black/[0.07] bg-[#FBF8F2] shadow-[inset_0_1px_2px_rgba(26,23,33,0.06)] sm:h-9 sm:w-9 3xl:h-11 3xl:w-11">
        <img
          src={app.iconUrl}
          alt=""
          width={24}
          height={24}
          loading="lazy"
          decoding="async"
          className="h-6 w-6 object-contain 3xl:h-7 3xl:w-7"
        />
      </div>

      <div className="min-w-0">
        <h3 className="truncate text-[14px] font-medium leading-snug tracking-[-0.005em] text-ink dark:text-bone 3xl:text-[16px]">
          {app.title}
        </h3>
        <p className="truncate text-[12px] leading-snug text-muted dark:text-night-muted 3xl:text-[12.5px]">
          {app.description}
        </p>
      </div>

      <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted md:block 3xl:text-[12px]">
        {CATEGORY_LABELS[app.category]}
      </span>

      <div className="flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={() => onInfo(app)}
          aria-label={`Details for ${app.title}`}
          className="tap flex h-7 w-7 items-center justify-center rounded-[2px] text-muted transition-colors duration-200 hover:bg-ink/[0.06] hover:text-ink active:bg-ink/10 dark:text-night-muted dark:hover:bg-bone/10 dark:hover:text-bone dark:active:bg-bone/15"
        >
          <InfoIcon className="h-4 w-4" />
        </button>
        <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent dark:text-night-muted dark:group-hover:text-night-accent 3xl:h-4 3xl:w-4" />
      </div>
    </div>
  </article>
);

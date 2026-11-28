import React from 'react';
import type { FilterId, ViewMode } from '../types';
import { DISCIPLINES, FILTER_COUNTS } from '../constants';
import { GridIcon } from './icons/GridIcon';
import { ListIcon } from './icons/ListIcon';

interface ToolbarProps {
  filter: FilterId;
  onFilterChange: (filter: FilterId) => void;
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
  shown: number;
}

/** Discipline filters with live counts, plus the grid/list switch. */
export const Toolbar: React.FC<ToolbarProps> = ({
  filter,
  onFilterChange,
  view,
  onViewChange,
  shown,
}) => (
  <div className="flex flex-col gap-1 border-y border-hairline py-1.5 dark:border-night-line sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-2">
    <div
      role="group"
      aria-label="Filter by discipline"
      className="filter-strip -mx-[var(--gutter)] flex flex-nowrap items-center gap-x-4 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:flex-wrap sm:gap-x-6 sm:overflow-visible sm:px-0"
    >
      {DISCIPLINES.map((discipline) => {
        const isActive = filter === discipline.id;
        return (
          <button
            key={discipline.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onFilterChange(discipline.id)}
            className={`group tap-block flex items-center font-mono text-[11px] uppercase leading-none tracking-[0.14em] transition-colors duration-200 3xl:text-[12px] ${
              isActive
                ? 'text-ink dark:text-bone'
                : 'text-muted hover:text-ink active:text-ink dark:text-night-muted dark:hover:text-bone dark:active:text-bone'
            }`}
          >
            <span className="relative flex items-baseline gap-1.5 pb-2 pt-1.5">
              {discipline.label}
              <span
                className={`text-[11px] tabular-nums 3xl:text-[12px] ${
                  isActive ? 'text-jade dark:text-night-jade' : 'text-muted dark:text-night-muted'
                }`}
              >
                {FILTER_COUNTS[discipline.id]}
              </span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-jade transition-transform duration-300 dark:bg-night-jade ${
                  isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </span>
          </button>
        );
      })}
    </div>

    <div className="flex items-center justify-between gap-4 sm:justify-end">
      <span
        aria-live="polite"
        className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted 3xl:text-[12px]"
      >
        {shown} shown
      </span>
      <span aria-hidden="true" className="h-4 w-px bg-hairline dark:bg-night-line" />
      <div className="flex items-center overflow-hidden rounded-[2px] border border-hairline dark:border-night-line">
        <button
          type="button"
          aria-pressed={view === 'grid'}
          aria-label="Grid view"
          title="Grid view"
          onClick={() => onViewChange('grid')}
          className={`tap-block flex h-[30px] w-[34px] items-center justify-center transition-colors duration-200 3xl:h-[34px] 3xl:w-[40px] ${
            view === 'grid'
              ? 'bg-ink text-paper dark:bg-bone dark:text-night'
              : 'text-muted hover:text-ink active:bg-ink/10 dark:text-night-muted dark:hover:text-bone dark:active:bg-bone/10'
          }`}
        >
          <GridIcon className="h-[15px] w-[15px] 3xl:h-4 3xl:w-4" />
        </button>
        <button
          type="button"
          aria-pressed={view === 'list'}
          aria-label="List view"
          title="List view"
          onClick={() => onViewChange('list')}
          className={`tap-block flex h-[30px] w-[34px] items-center justify-center border-l border-hairline transition-colors duration-200 dark:border-night-line 3xl:h-[34px] 3xl:w-[40px] ${
            view === 'list'
              ? 'bg-ink text-paper dark:bg-bone dark:text-night'
              : 'text-muted hover:text-ink active:bg-ink/10 dark:text-night-muted dark:hover:text-bone dark:active:bg-bone/10'
          }`}
        >
          <ListIcon className="h-[15px] w-[15px] 3xl:h-4 3xl:w-4" />
        </button>
      </div>
    </div>
  </div>
);

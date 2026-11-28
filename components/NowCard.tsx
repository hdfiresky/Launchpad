import React from 'react';
import { useClock } from '../hooks/useClock';
import { HERO_STATS, PROFILE } from '../data/profile';

/**
 * The hero's right column: a live ledger of what is happening now. It keeps
 * the clock that anchored the original launchpad, but reads as a status card
 * for the person rather than the shelf.
 */
export const NowCard: React.FC = () => {
  const clock = useClock();

  return (
    <aside
      aria-labelledby="now-heading"
      className="rise relative border border-hairline bg-surface/70 backdrop-blur-[2px] dark:border-night-line dark:bg-night-surface/60 3xl:bg-surface/50"
      style={{ animationDelay: '260ms' }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-2.5 dark:border-night-line 3xl:px-6 3xl:py-3.5">
        <h2
          id="now-heading"
          className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted dark:text-night-muted 3xl:text-[10.5px]"
        >
          Currently
        </h2>
        <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-jade dark:text-night-jade 3xl:text-[10px]">
          <span aria-hidden="true" className="relative flex h-1.5 w-1.5 items-center justify-center">
            <span className="dot-pulse absolute h-1.5 w-1.5 rounded-full bg-jade/70 dark:bg-night-jade/70" />
            <span className="relative h-1 w-1 rounded-full bg-jade dark:bg-night-jade" />
          </span>
          Problembuddy
        </p>
      </div>

      <div className="px-4 pb-6 pt-5 sm:px-5 3xl:px-6 3xl:pb-8 3xl:pt-6">
        <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-muted dark:text-night-muted">
          Your local time
        </p>
        <p className="mt-2 font-mono text-[clamp(2.5rem,6vw,3.35rem)] leading-none tracking-[-0.035em] tabular-nums text-ink dark:text-bone 3xl:text-[4.5rem]">
          {clock.time}
          {clock.meridiem ? (
            <span className="ml-2.5 align-baseline font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-muted dark:text-night-muted 3xl:ml-3 3xl:text-[11.5px]">
              {clock.meridiem}
            </span>
          ) : null}
        </p>
        <p className="mt-4 text-[14.5px] leading-snug text-ink/85 dark:text-bone/85 3xl:text-[16px]">
          {clock.greeting}.
        </p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted dark:text-night-muted 3xl:text-[11px]">
          {clock.date}
        </p>

        <p className="mt-5 border-t border-hairline pt-4 text-[13.5px] leading-[1.6] text-ink/80 dark:border-night-line dark:text-bone/80 3xl:text-[14.5px]">
          {PROFILE.now}
        </p>
      </div>

      <dl className="grid grid-cols-3 border-t border-hairline dark:border-night-line">
        {HERO_STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-4 py-3 3xl:px-6 3xl:py-5 ${
              i > 0 ? 'border-l border-hairline dark:border-night-line' : ''
            }`}
          >
            <dt className="font-mono text-[8.5px] uppercase leading-tight tracking-[0.14em] text-muted dark:text-night-muted 3xl:text-[9.5px]">
              {stat.label}
            </dt>
            <dd className="mt-1 font-mono text-[15px] leading-none tabular-nums text-ink dark:text-bone 3xl:mt-1.5 3xl:text-[18px]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
};

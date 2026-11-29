import React from 'react';
import { useClock } from '../hooks/useClock';
import { HERO_STATS, PROFILE } from '../data/profile';

/**
 * What the hero ledger holds, reduced to two lines: the live clock and what is
 * on the bench, then the standing figures. It began as a 400px card in the
 * hero's right column; the plate needed that space, and none of this is worth
 * a screenful.
 */
export const NowStrip: React.FC = () => {
  const clock = useClock();

  return (
    <div
      className="rise mt-10 border-t border-hairline pt-3 dark:border-night-line lg:mt-12"
      style={{ animationDelay: '320ms' }}
    >
      <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-jade dark:text-night-jade">
          <span aria-hidden="true" className="relative flex h-1.5 w-1.5 items-center justify-center">
            <span className="dot-pulse absolute h-1.5 w-1.5 rounded-full bg-jade/70 dark:bg-night-jade/70" />
            <span className="relative h-1 w-1 rounded-full bg-jade dark:bg-night-jade" />
          </span>
          Currently
        </span>
        <span className="font-mono text-[12px] leading-none tabular-nums text-ink dark:text-bone">
          {clock.time}
          {clock.meridiem ? (
            <span className="ml-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted">
              {clock.meridiem}
            </span>
          ) : null}
        </span>
        <span aria-hidden="true" className="text-muted dark:text-night-muted">
          ·
        </span>
        <span className="text-[13px] leading-snug text-ink/80 dark:text-bone/80">{PROFILE.now}</span>
      </p>

      <div className="mt-2 hidden items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted dark:text-night-muted md:flex">
        <span>One developer · {HERO_STATS[0].value} apps live</span>
        <span>
          {HERO_STATS[1].value} releases · two deploy paths · {HERO_STATS[2].value} trackers
        </span>
        <span>{PROFILE.location}</span>
      </div>
    </div>
  );
};

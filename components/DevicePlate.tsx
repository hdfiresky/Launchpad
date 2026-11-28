import React from 'react';
import type { ProjectCover } from '../data/projects';

/**
 * A portrait screenshot is a phone screen, so it is framed as one: a thin bezel
 * and the 4:5 crop left alone. Never stretched into a landscape plate.
 */
export const DevicePlate: React.FC<{ cover: ProjectCover }> = ({ cover }) => (
  <div className="relative mx-auto w-full">
    <div className="overflow-hidden rounded-[1.9rem] border border-ink/20 bg-ink p-[6px] shadow-[0_26px_60px_-32px_rgba(26,23,33,0.6)] dark:border-bone/20 dark:bg-black dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.95)] sm:rounded-[2.1rem] sm:p-[7px]">
      <div className="overflow-hidden rounded-[1.5rem] bg-paper dark:bg-night sm:rounded-[1.65rem]">
        <img
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
    </div>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -right-[2px] top-[18%] h-12 w-[2px] rounded-r bg-ink/25 dark:bg-bone/25"
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -right-[2px] top-[34%] h-8 w-[2px] rounded-r bg-ink/20 dark:bg-bone/20"
    />
  </div>
);

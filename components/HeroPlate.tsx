import React from 'react';
import { projectById } from '../data/projects';
import { studyLink } from '../routing';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';

const FLAGSHIP = projectById('zenith');

/** `24` from the study's own first metric, not a number typed here. */
const modules = FLAGSHIP?.metrics[0];
const count = modules ? modules.value.replace(/^0+(?=\d)/, '') : null;
const measure = modules ? `${count} ${modules.label.toLowerCase()}` : null;

interface HeroPlateProps {
  onOpenStudy: (id: string) => void;
}

/**
 * The hero's right column: the flagship, shown whole.
 *
 * The frame is fitted to the screen, not the other way round - the image is
 * sized by height and the plate shrinks to it, so the mat stays a narrow inset
 * (about 6% a side) instead of a field of paper around a small phone. The
 * caption sits in the frame's foot and carries the one fact worth reading at
 * this size, and the whole surface opens the study.
 *
 * Below `lg` it is a normal item between the claim and the copy; from `lg` it is
 * placed against the grid's right edge at a height drawn from the viewport, so
 * it can run taller than the text beside it.
 */
export const HeroPlate: React.FC<HeroPlateProps> = ({ onOpenStudy }) => {
  const cover = FLAGSHIP?.cover;
  if (!FLAGSHIP || !cover) return null;

  return (
    <figure
      className="rise cell group relative flex w-fit max-w-full flex-col self-start border border-hairline bg-ink/[0.035] dark:border-night-line dark:bg-bone/[0.04] lg:absolute lg:top-0 lg:right-0 lg:h-full lg:w-[calc(100%/3-21.33px)] lg:max-w-[27rem] xl:w-[calc(100%/3-32px)] 3xl:w-[calc(100%/3-42.67px)]"
      style={{ animationDelay: '260ms' }}
    >
      <a
        {...studyLink(FLAGSHIP.id, onOpenStudy)}
        aria-label={`Read the ${FLAGSHIP.title} case study`}
        className="cell-link absolute inset-0 z-10"
      />

      <div className="relative flex h-[41svh] items-center justify-center p-3.5 sm:h-[62svh] sm:p-5 lg:h-auto lg:min-h-0 lg:flex-1 lg:p-0">
        <img
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-auto max-w-full lg:absolute lg:inset-0 lg:h-full lg:w-full lg:object-contain lg:p-5 3xl:p-6"
        />
      </div>

      <figcaption className="border-t border-hairline px-3.5 py-3 dark:border-night-line 3xl:px-4 3xl:py-3.5">
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="font-display text-[15.5px] font-medium leading-none tracking-[-0.01em] text-ink dark:text-bone 3xl:text-[17px]">
            {FLAGSHIP.title}
          </span>
          <span className="font-mono text-[11px] uppercase leading-none tracking-[0.13em] text-muted dark:text-night-muted">
            {measure}
            <span className="hidden sm:inline"> · Android and web</span>
          </span>
        </p>

        <span className="mt-2 inline-flex h-11 items-center font-display text-[14.5px] font-medium text-ink dark:text-bone">
          <span className="inline-flex items-center gap-1.5 border-b border-ink/30 pb-px transition-colors duration-300 group-hover:border-accent group-hover:text-accent dark:border-bone/30 dark:group-hover:border-night-accent dark:group-hover:text-night-accent">
            Read case study
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </span>
      </figcaption>
    </figure>
  );
};

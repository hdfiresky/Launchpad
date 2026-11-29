import React from 'react';
import { APPS, formatIndex } from '../constants';
import { projectById } from '../data/projects';
import { studyLink } from '../routing';
import { SectionMarker } from './SectionMarker';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';

/**
 * 00 — Start here: three built things, one screen, one sentence and one number
 * each, before the case studies.
 *
 * The plates set the geometry. From `xl` the sheet's columns are sized from the
 * captures themselves — one track per plate, being the plate's aspect plus a
 * side margin worth the same share of the band's height. So all three plates
 * run the band's full height, stand on one baseline and carry the same margin
 * either side, which is why the columns are not equal. A phone screen is a
 * narrow object and a catalogue page is a wide one; equal columns would leave
 * the phone floating in a field of mat and press the wide plates into the rules.
 *
 * The sheet begins at `xl` because that is the first width where the narrowest
 * column — the phone's — can hold its own index line, its count and a one-line
 * `Read case study` without wrapping. Below that the same cells are one snap row
 * of cards; the plates bleed to the card's edges, and the phone is framed to the
 * top of its screen (down to the Today card's bottom rule), because a 300px card
 * cannot hold a whole phone screen and a whole desktop page at a size that reads.
 *
 * The sentence and the number are not written here: they come from the app and
 * from the study's first metric, so a corrected count reaches the band without
 * an edit. Only the crops and their alt text are local to this row.
 */
const PLATE_GUTTER = 0.22; // side mat, as a share of the band's height

interface Figure {
  src: string;
  width: number;
  height: number;
  /** Frame aspect below `lg`. Omitted when the whole capture is shown. */
  narrow?: number;
  /** What is actually on the screen, not what the app is. */
  alt: string;
}

interface Source {
  /** Matches both an entry in `APPS` and a study in `PROJECTS`. */
  id: string;
  kicker: string;
  figure: Figure;
}

const SOURCES: Source[] = [
  {
    id: 'zenith',
    kicker: 'Android · Web',
    figure: {
      src: '/launchpad/work/zenith-deck.webp',
      width: 720,
      height: 1280,
      // Stops on the Today card's bottom rule: 63% of the screen, no cut
      // through a row of text.
      narrow: 0.891,
      alt: 'Zenith on Android: a quick-launch row of module chips above a Today card with three items kept and a focus timer at 6:11, and four tiles for open loops, habit pulse, net vault and relationships.',
    },
  },
  {
    id: 'dramaverse',
    kicker: 'Web · Catalogue',
    figure: {
      src: '/launchpad/work/plates/dramaverse.webp',
      width: 1200,
      height: 730,
      alt: 'Dramaverse: a search field above a count reading 5,759 dramas, then two rows of five posters, each with its rating, year and episode count.',
    },
  },
  {
    id: 'asset-generator',
    kicker: 'Web · Tool',
    figure: {
      src: '/launchpad/work/plates/asset-generator.webp',
      width: 985,
      height: 574,
      alt: 'Asset Generator Pro: the Download SVG and Generate Assets buttons, the PWA and Extension asset tabs, a green Download .zip button, and four generated icon files listed with their sizes.',
    },
  },
];

interface Entry extends Source {
  title: string;
  /** The app's own one-liner, so the band cannot contradict the toolkit. */
  sentence: string;
  /** The study's first metric: the number this band leads with. */
  value: string;
  label: string;
  href: string;
  /** Frame aspect below `lg`. */
  narrow: number;
  /** Frame aspect from `lg`: the plate, plus the same mat on both sides. */
  band: number;
}

/** `08` is an index-sheet numeral; a sentence needs the plain `8`. */
const asCount = (value: string): string => value.replace(/^0+(?=\d)/, '');

const ENTRIES: Entry[] = SOURCES.map((source) => {
  const app = APPS.find((candidate) => candidate.id === source.id);
  const metric = projectById(source.id)?.metrics[0];
  if (!app || !metric) return null;

  const aspect = source.figure.width / source.figure.height;

  return {
    ...source,
    title: app.title,
    sentence: app.description,
    value: asCount(metric.value),
    label: metric.label,
    href: app.href,
    narrow: source.figure.narrow ?? aspect,
    band: aspect + 2 * PLATE_GUTTER,
  };
}).filter((entry): entry is Entry => entry !== null);

/**
 * The sheet's tracks, one per plate: as wide as the plate plus twice the mat.
 * Written as `fr` so the three cells divide whatever width the shell gives them
 * in the same proportion at every breakpoint.
 */
const TRACKS = SOURCES.map(({ figure }) => `${(figure.width / figure.height + 2 * PLATE_GUTTER).toFixed(3)}fr`).join(' ');

interface ProofProps {
  onOpenStudy: (id: string) => void;
}

const COUNT = ENTRIES.length;

/**
 * The three entries render as one list: a ruled sheet from `xl`, a snap row of
 * the same cells below it. Each cell is a header strip, a plate, then the
 * title, the sentence and both ways out — the whole cell opens the study, and
 * `Open app` sits above that control rather than inside it.
 */
export const Proof: React.FC<ProofProps> = ({ onOpenStudy }) => (
  <section
    id="proof"
    aria-labelledby="proof-title"
    className="shell relative border-t border-hairline pb-8 pt-8 dark:border-night-line lg:pb-10 lg:pt-10"
  >
    <SectionMarker number="00" label="Start here" trailing={`${COUNT} live apps`} />

    <div className="mt-4 grid gap-2 sm:mt-5 lg:grid-cols-12 lg:items-baseline lg:gap-10">
      <h2
        id="proof-title"
        className="font-display text-[clamp(1.35rem,2.1vw,1.85rem)] font-medium leading-[1.1] tracking-[-0.025em] text-ink [text-wrap:balance] dark:text-bone lg:col-span-6 3xl:text-[2.1rem]"
      >
        Three of the fifteen
        <span className="text-jade dark:text-night-jade">.</span>
      </h2>
      <p className="max-w-[38ch] text-[12.5px] leading-[1.6] text-muted [text-wrap:pretty] dark:text-night-muted lg:col-span-4 lg:col-start-9 3xl:text-[13px]">
        Fifteen are live on this domain. These three are the quickest to see.
      </p>
    </div>

    <ul
      tabIndex={0}
      aria-label="Three built apps"
      style={{ '--tracks': TRACKS } as React.CSSProperties}
      className="mt-4 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto pb-1 [contain:paint] [scrollbar-width:none] [-ms-overflow-style:none] lg:mt-5 xl:grid xl:grid-cols-[var(--tracks)] xl:items-stretch xl:gap-0 xl:divide-x xl:divide-hairline xl:overflow-visible xl:border xl:border-hairline xl:pb-0 dark:xl:divide-bone/15 dark:xl:border-bone/15 xl:[contain:none] [&::-webkit-scrollbar]:hidden"
    >
      {ENTRIES.map((entry, index) => (
        <li
          key={entry.id}
          style={{ '--narrow': entry.narrow, '--band': entry.band } as React.CSSProperties}
          className="flex w-[74vw] max-w-[330px] shrink-0 snap-start flex-col border border-hairline bg-paper dark:border-night-line dark:bg-night xl:w-auto xl:max-w-none xl:border-0"
        >
          <article className="cell group relative flex h-full flex-col">
            <a
              {...studyLink(entry.id, onOpenStudy)}
              aria-label={`Read the ${entry.title} case study`}
              className="cell-link absolute inset-0 z-10"
            />

            {/* The index line and the count share a line only in the widest
                cells; below that the count sits under the index, so the three
                headers are always the same height and the plates always start
                on the same line. It pairs at `4xl`, later than the action row,
                because the count is a wider block than the two controls. */}
            <div className="flex flex-col gap-1 px-5 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted dark:text-night-muted sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 sm:px-6 xl:flex-col xl:items-start xl:gap-0.5 4xl:flex-row 4xl:items-baseline 4xl:justify-between 3xl:text-[12px]">
              <span className="flex items-baseline gap-2">
                <span className="tabular-nums text-jade dark:text-night-jade">{formatIndex(index + 1)}</span>
                <span aria-hidden="true">·</span>
                {entry.kicker}
              </span>
              <span className="ml-auto flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="font-display text-[1.05rem] leading-none tabular-nums tracking-[-0.01em] text-ink dark:text-bone 3xl:text-[1.2rem] 4xl:text-[1.3rem]">
                  {entry.value}
                </span>
                {/* A shade down onto the numeral's optical baseline. */}
                <span className="relative top-px">{entry.label}</span>
              </span>
            </div>

            <figure className="relative mt-2 aspect-[var(--narrow)] overflow-hidden border-y border-hairline bg-ink/[0.035] dark:border-bone/15 dark:bg-bone/[0.05] xl:mt-3 xl:aspect-[var(--band)]">
              <img
                src={entry.figure.src}
                alt={entry.figure.alt}
                width={entry.figure.width}
                height={entry.figure.height}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-top dark:opacity-[0.85] xl:left-1/2 xl:right-auto xl:w-auto xl:max-w-none xl:-translate-x-1/2 xl:object-contain xl:ring-1 xl:ring-ink/10 dark:xl:ring-bone/10"
              />
            </figure>

            <div className="flex flex-1 flex-col px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6">
              <h3 className="font-display text-[1.35rem] font-medium leading-[1.06] tracking-[-0.025em] text-ink [text-wrap:balance] dark:text-bone 3xl:text-[1.6rem] 4xl:text-[1.8rem]">
                {entry.title}
              </h3>

              <p className="mt-1.5 max-w-[46ch] text-[12.5px] leading-[1.55] text-muted [text-wrap:balance] dark:text-night-muted 3xl:max-w-[50ch] 3xl:text-[13.5px] 4xl:max-w-[56ch] 4xl:text-[14.5px]">
                {entry.sentence}
              </p>

              {/* Stacked on the sheet: only the widest cells can hold both
                  controls on one line, and an uneven action row would be the
                  first thing the eye caught. Paired on a card, where every card
                  is the same width. */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-5 xl:flex-col xl:items-start xl:gap-y-0 3xl:flex-row 3xl:items-center 3xl:justify-between">
                <span className="inline-flex h-11 items-center font-display text-[15px] font-medium text-ink dark:text-bone 3xl:text-[16px]">
                  <span className="inline-flex items-center gap-1.5 border-b border-ink/30 pb-px transition-colors duration-300 group-hover:border-accent group-hover:text-accent dark:border-bone/30 dark:group-hover:border-night-accent dark:group-hover:text-night-accent">
                    Read case study
                    <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </span>

                <a
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-block group/app relative z-20 inline-flex h-11 shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:text-ink dark:text-night-muted dark:hover:text-bone 3xl:text-[12px]"
                >
                  Open app
                  <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-300 group-hover/app:-translate-y-0.5 group-hover/app:translate-x-0.5" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>

    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted xl:hidden">
      Two more
      <span aria-hidden="true"> →</span>
    </p>
  </section>
);

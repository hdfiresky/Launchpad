import React from 'react';
import type { ProjectVisual as VisualKind } from '../data/projects';

type Variant = 'card' | 'page';

/**
 * Two type registers inside a plate, and neither goes below 11px.
 * `MICRO` is the tag register: frame labels, indices, chips, edge names.
 * `NOTE` is the sentence register: descriptions, caveats, protocol lines.
 * The 3xl/4xl steps climb from those floors rather than from a 7–9px base.
 */
const MICRO = 'text-[11px] 3xl:text-[12px] 4xl:text-[13px]';
const NOTE = 'text-[12px] 3xl:text-[13px] 4xl:text-[14px]';

interface FrameProps {
  label: string;
  meta: string;
  variant: Variant;
  children: React.ReactNode;
}

/**
 * Every figure is a plate: a hairline frame, a mono caption row, and a body.
 * Keeps four different diagrams reading as one set.
 *
 * In a strip the plate fills its band (`card`), so the drawing takes up the
 * slack of the tallest cell instead of leaving a hole under the metrics.
 * Inside a dossier (`page`) the plate stays content-sized.
 */
const Frame: React.FC<FrameProps> = ({ label, meta, variant, children }) => {
  const fill = variant === 'card';

  return (
    <div
      className={`overflow-hidden border border-hairline bg-surface/60 dark:border-night-line dark:bg-night-surface/40 ${
        fill ? 'flex min-h-0 flex-1 flex-col' : ''
      }`}
    >
      <div className="flex shrink-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-hairline px-3 py-2 dark:border-night-line 3xl:px-4 3xl:py-2.5">
        <span
          className={`shrink-0 font-mono ${MICRO} uppercase leading-tight tracking-[0.14em] text-muted dark:text-night-muted`}
        >
          {label}
        </span>
        <span
          className={`min-w-0 truncate font-mono ${MICRO} uppercase leading-tight tracking-[0.1em] text-muted dark:text-night-muted`}
        >
          {meta}
        </span>
      </div>
      <div
        className={
          fill
            ? 'flex min-h-0 flex-1 flex-col p-3.5 sm:p-4 3xl:p-5'
            : 'p-4 sm:p-6 3xl:p-7'
        }
      >
        {children}
      </div>
    </div>
  );
};

/* ── Release pipeline: two entry paths, one contract ─────────────── */

const ENTRY_PATHS = [
  {
    badge: 'Path A · 01',
    chain: 'tag → Actions → build · zip → scp → restricted-deploy.sh',
    state: 'retired 2026',
    retired: true,
  },
  {
    badge: 'Path B · 02',
    chain: 'build → zip → scp → sudo root-deploy.sh <app>.zip',
    state: 'current',
    retired: false,
  },
];

const CONTRACT = [
  { name: 'unpack', detail: 'releases/<app>/<timestamp>' },
  { name: 'guard', detail: 'index.html present, else abort and clean up' },
  { name: 'preserve', detail: 'live release copied to _previous' },
  { name: 'activate', detail: 'ln -sfn, one pointer swap' },
  { name: 'verify', detail: 'curl localhost/<app>/, logged' },
];

/**
 * A path reads as a heading then a chain: badge and state share a line, the
 * chain gets the full width beneath. Nothing has to compete for a column.
 */
const PathRow: React.FC<{
  badge: string;
  chain: string;
  state: string;
  retired: boolean;
}> = ({ badge, chain, state, retired }) => (
  <div
    className={`border-l-2 py-2 pl-3 ${
      retired
        ? 'border-dashed border-hairline dark:border-night-line'
        : 'border-solid border-accent dark:border-night-accent'
    }`}
  >
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
      <span
        className={`font-mono ${MICRO} uppercase leading-none tracking-[0.14em] ${
          retired ? 'text-muted dark:text-night-muted' : 'text-accent dark:text-night-accent'
        }`}
      >
        {badge}
      </span>
      <span
        className={`border px-1.5 py-[3px] font-mono ${MICRO} uppercase leading-none tracking-[0.1em] ${
          retired
            ? 'border-hairline text-muted dark:border-night-line dark:text-night-muted'
            : 'border-jade/50 text-jade dark:border-night-jade/50 dark:text-night-jade'
        }`}
      >
        {state}
      </span>
    </div>
    <p
      className={`mt-1.5 break-words font-mono ${MICRO} leading-[1.65] ${
        retired ? 'text-muted dark:text-night-muted' : 'text-ink dark:text-bone'
      }`}
    >
      {chain}
    </p>
  </div>
);

const ContractRow: React.FC<{ index: number; name: string; detail: string }> = ({
  index,
  name,
  detail,
}) => (
  <li className="grid grow grid-cols-[1.7rem_minmax(0,1fr)] gap-x-2.5 border-b border-hairline py-2.5 dark:border-night-line sm:grid-cols-[1.7rem_5.9rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-3">
    <span className={`font-mono ${MICRO} tabular-nums leading-relaxed text-jade dark:text-night-jade`}>
      {String(index).padStart(2, '0')}
    </span>
    <span
      className={`font-mono ${MICRO} uppercase leading-relaxed tracking-[0.1em] text-ink dark:text-bone`}
    >
      {name}
    </span>
    <span
      className={`col-start-2 min-w-0 font-mono ${MICRO} leading-[1.6] text-muted dark:text-night-muted sm:col-start-3`}
    >
      {detail}
    </span>
  </li>
);

const PipelineFigure: React.FC<{ variant: Variant }> = ({ variant }) => (
  <Frame label="The release contract" meta="02 paths · 05 steps" variant={variant}>
    <div className="space-y-1.5">
      {ENTRY_PATHS.map((path) => (
        <PathRow key={path.badge} {...path} />
      ))}
    </div>

    <p
      className={`mt-3 flex items-start gap-2 font-mono ${MICRO} uppercase leading-[1.5] tracking-[0.12em] text-muted dark:text-night-muted`}
    >
      <span
        aria-hidden="true"
        className="mt-[3px] h-2.5 w-px shrink-0 bg-hairline dark:bg-night-line"
      />
      Both paths land in the same contract
    </p>

    <ol className={`mt-2 ${variant === 'card' ? 'flex min-h-0 flex-1 flex-col' : ''}`}>
      {CONTRACT.slice(0, 3).map((step, index) => (
        <ContractRow key={step.name} index={index + 1} {...step} />
      ))}

      <li className="grow border-y border-hairline bg-ink/[0.028] dark:border-night-line dark:bg-bone/[0.05]">
        <p className="flex items-start gap-2.5 py-2.5">
          <span
            aria-hidden="true"
            className="ml-0.5 mt-[2px] h-4 w-[2px] shrink-0 bg-ink dark:bg-bone"
          />
          <span
            className={`font-mono ${NOTE} uppercase leading-[1.45] tracking-[0.08em] text-ink dark:text-bone`}
          >
            Nginx serves here — the swap is atomic
          </span>
        </p>
      </li>

      {CONTRACT.slice(3).map((step, index) => (
        <ContractRow key={step.name} index={index + 4} {...step} />
      ))}
    </ol>

    <div className="mt-3 flex items-start gap-2 border-t border-dashed border-hairline pt-2.5 dark:border-night-line">
      <svg
        aria-hidden="true"
        viewBox="0 0 28 28"
        className="mt-[2px] h-6 w-6 shrink-0 text-jade dark:text-night-jade"
      >
        <path
          d="M23 27V9a5 5 0 0 0-5-5H7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2.5 2.5"
          strokeLinecap="round"
        />
        <path
          d="M9.8 1.2 5.6 4l4.2 2.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="min-w-0">
        <p
          className={`font-mono ${MICRO} uppercase leading-relaxed tracking-[0.12em] text-jade dark:text-night-jade`}
        >
          rollback.sh → 03 preserve
        </p>
        <p className={`mt-1 font-mono ${NOTE} leading-[1.55] text-muted dark:text-night-muted`}>
          symlink repointed at _previous — a way back, not a next step
        </p>
      </div>
    </div>
  </Frame>
);

/* ── Tutorial stations ───────────────────────────────────────────── */

const STATIONS = [
  { name: 'Analyzer', note: 'Decides whether the topic is time-sensitive' },
  { name: 'Outliner', note: 'JSON outline with per-heading plan' },
  { name: 'Researcher', note: 'DuckDuckGo, then Serper, then synthesis' },
  { name: 'Writer', note: 'Section by section, compressed context' },
  { name: 'Assembler', note: 'Markdown, assembled in the client' },
];

const TutorialFigure: React.FC<{ variant: Variant }> = ({ variant }) => (
  <Frame label="Agent pipeline" meta="05 stations" variant={variant}>
    <ol
      className={`border-t border-hairline dark:border-night-line ${
        variant === 'card' ? 'flex min-h-0 flex-1 flex-col' : ''
      }`}
    >
      {STATIONS.map((station, index) => (
        <li
          key={station.name}
          className={`grid grid-cols-[1.7rem_minmax(0,1fr)] items-baseline gap-2 border-b border-hairline py-2.5 dark:border-night-line ${
            variant === 'card' ? 'grow' : ''
          }`}
        >
          <span className={`font-mono ${MICRO} tabular-nums text-jade dark:text-night-jade`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <p
              className={`font-mono ${MICRO} uppercase leading-tight tracking-[0.12em] text-ink dark:text-bone`}
            >
              {station.name}
            </p>
            <p className={`mt-1 ${NOTE} leading-[1.55] text-muted dark:text-night-muted`}>
              {station.note}
            </p>
          </div>
        </li>
      ))}
    </ol>

    <div className="mt-3 flex shrink-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5 border-l-2 border-accent bg-accent/[0.05] px-2.5 py-2 dark:border-night-accent dark:bg-night-accent/[0.09]">
      <span
        className={`font-mono ${MICRO} uppercase tracking-[0.12em] text-accent dark:text-night-accent`}
      >
        FastAPI proxy
      </span>
      <span className={`font-mono ${NOTE} leading-[1.5] text-muted dark:text-night-muted`}>
        key rotation · 429 when the pool empties
      </span>
    </div>
  </Frame>
);

/* ── Similarity search ───────────────────────────────────────────── */

const SIMILARITY_STEPS: ReadonlyArray<{ name: string; note: string; chips?: string[] }> = [
  { name: '34 MB catalogue', note: '16,770 rows, fetched once' },
  { name: 'Candidate prefilter', note: 'author · genre · tag overlap' },
  { name: 'Description tokens', note: 'significant words, cached per row' },
  {
    name: 'Weighted score',
    note: 'four signals, one number',
    chips: ['Genres', 'Tags', 'Author', 'Shared words'],
  },
  { name: 'Top 5', note: 'user sort breaks the tie' },
];

const SimilarityFigure: React.FC<{ variant: Variant }> = ({ variant }) => (
  <Frame label="Recommendation" meta="two stages" variant={variant}>
    <ol className={variant === 'card' ? 'flex min-h-0 flex-1 flex-col' : ''}>
      {SIMILARITY_STEPS.map((step, index) => {
        const first = index === 0;
        const last = index === SIMILARITY_STEPS.length - 1;

        return (
          <li
            key={step.name}
            className={`relative pl-3.5 ${last ? '' : 'pb-3.5'} ${
              variant === 'card' ? 'grow' : ''
            }`}
          >
            {/* The rail connects bullets, it does not run alongside the text:
                it starts at the first dot and stops at the last one. */}
            {first ? null : (
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-2 w-px bg-hairline dark:bg-night-line"
              />
            )}
            {last ? null : (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 top-2 w-px bg-hairline dark:bg-night-line"
              />
            )}
            <span
              aria-hidden="true"
              className="absolute -left-[2.5px] top-[5px] h-1.5 w-1.5 rounded-full bg-ink/25 dark:bg-bone/35"
            />
            <p className="text-[13px] font-medium leading-tight text-ink dark:text-bone 3xl:text-[14px]">
              {step.name}
            </p>
            <p className={`mt-1 font-mono ${NOTE} leading-[1.55] text-muted dark:text-night-muted`}>
              {step.note}
            </p>
            {step.chips ? (
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {step.chips.map((chip) => (
                  <li
                    key={chip}
                    className={`border border-hairline px-1.5 py-[3px] font-mono ${MICRO} uppercase leading-none tracking-[0.06em] text-muted dark:border-night-line dark:text-night-muted`}
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ol>
  </Frame>
);

/* ── Agent graph ─────────────────────────────────────────────────── */

/**
 * The graph is drawn in HTML, not as a scaled SVG: labels keep their real
 * pixel size at every plate width. Wires are hairlines, the arrowheads are
 * chevrons, and the routing labels sit on the wire they belong to.
 */
const ChevronDown: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 10 6" className={`h-[6px] w-[10px] ${className}`}>
    <path
      d="M1 1.2 5 4.8 9 1.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChevronRight: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 6 10" className={`h-[10px] w-[6px] ${className}`}>
    <path
      d="M1.2 1 4.8 5 1.2 9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GraphNode: React.FC<{ name: string; note: string }> = ({ name, note }) => (
  <div className="border border-hairline bg-surface px-3 py-2.5 text-center dark:border-night-line dark:bg-night-surface sm:px-3.5 3xl:px-4 3xl:py-3">
    <p className="text-[13px] font-medium leading-tight text-ink dark:text-bone 3xl:text-[14px]">
      {name}
    </p>
    <p
      className={`mt-1 font-mono ${MICRO} uppercase leading-[1.35] tracking-[0.08em] text-muted dark:text-night-muted`}
    >
      {note}
    </p>
  </div>
);

const GraphPill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    className={`inline-flex items-center rounded-full border border-hairline bg-paper px-3.5 py-1.5 font-mono ${MICRO} uppercase leading-none tracking-[0.16em] text-muted dark:border-night-line dark:bg-night dark:text-night-muted 3xl:px-4 3xl:py-2`}
  >
    {children}
  </span>
);

const GraphFigure: React.FC<{ variant: Variant }> = ({ variant }) => (
  <Frame label="Graph" meta="start → end" variant={variant}>
    <div
      role="img"
      aria-label="Agent graph: START feeds a Planner, which routes by keyword to a Researcher or directly to a Writer; both reach END."
      className={`mx-auto w-full ${
        variant === 'page' ? 'max-w-[460px]' : 'max-w-[340px]'
      } 3xl:max-w-[420px] ${variant === 'card' ? 'flex min-h-0 flex-1 flex-col' : ''}`}
    >
      <div className="flex flex-col items-center">
        <GraphPill>Start</GraphPill>
        <span aria-hidden="true" className="h-4 w-px bg-hairline dark:bg-night-line" />
        <ChevronDown className="text-muted dark:text-night-muted" />
      </div>

      <GraphNode name="Planner" note="picks an edge" />

      <div
        aria-hidden="true"
        className={`grid h-14 grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] ${
          variant === 'card' ? 'grow' : ''
        }`}
      >
        <div className="relative">
          <span
            className={`absolute left-1/2 top-0 -translate-x-1/2 font-mono ${MICRO} uppercase leading-none tracking-[0.08em] text-muted dark:text-night-muted`}
          >
            research
          </span>
          <span className="absolute left-1/2 right-0 top-[18px] h-px bg-hairline dark:bg-night-line" />
          <span className="absolute bottom-0 left-1/2 top-[18px] w-px bg-hairline dark:bg-night-line" />
          <ChevronDown className="absolute bottom-0 left-1/2 -translate-x-1/2 text-muted dark:text-night-muted" />
        </div>

        <div className="relative">
          <span className="absolute left-1/2 top-0 h-[18px] w-px bg-hairline dark:bg-night-line" />
          <span className="absolute inset-x-0 top-[18px] h-px bg-hairline dark:bg-night-line" />
        </div>

        <div className="relative">
          <span
            className={`absolute left-1/2 top-0 -translate-x-1/2 font-mono ${MICRO} uppercase leading-none tracking-[0.08em] text-muted dark:text-night-muted`}
          >
            direct
          </span>
          <span className="absolute left-0 right-1/2 top-[18px] h-px bg-hairline dark:bg-night-line" />
          <span className="absolute bottom-0 left-1/2 top-[18px] w-px bg-hairline dark:bg-night-line" />
          <ChevronDown className="absolute bottom-0 left-1/2 -translate-x-1/2 text-muted dark:text-night-muted" />
        </div>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] items-stretch sm:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)]">
        <div className="px-1.5">
          <GraphNode name="Researcher" note="search grounding" />
        </div>

        <div aria-hidden="true" className="flex flex-col items-center justify-center gap-1.5">
          <span
            className={`font-mono ${MICRO} uppercase leading-none tracking-[0.06em] text-muted dark:text-night-muted`}
          >
            draft
          </span>
          {/* Runs from plate edge to plate edge, so the arrow touches both
              boxes instead of floating in the gutter. */}
          <span className="-mx-1.5 flex w-[calc(100%+0.75rem)] items-center">
            <span className="h-px flex-1 bg-hairline dark:bg-night-line" />
            <ChevronRight className="shrink-0 text-muted dark:text-night-muted" />
          </span>
        </div>

        <div className="px-1.5">
          <GraphNode name="Writer" note="cites the output" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className={`grid h-9 grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] ${
          variant === 'card' ? 'grow' : ''
        }`}
      >
        {/* Both branches have to come back: the left drop turns into the
            crossbar, so Researcher is not left hanging. */}
        <div className="relative">
          <span className="absolute left-1/2 top-0 h-3 w-px bg-hairline dark:bg-night-line" />
          <span className="absolute left-1/2 right-0 top-3 h-px bg-hairline dark:bg-night-line" />
        </div>
        <div className="relative">
          <span className="absolute inset-x-0 top-3 h-px bg-hairline dark:bg-night-line" />
          <span className="absolute bottom-0 left-1/2 top-3 w-px bg-hairline dark:bg-night-line" />
          {/* The label belongs to the merged edge into END, not to one branch. */}
          <span
            className={`absolute left-1/2 top-0 -translate-x-1/2 font-mono ${MICRO} uppercase leading-none tracking-[0.08em] text-muted dark:text-night-muted`}
          >
            done
          </span>
          <ChevronDown className="absolute bottom-0 left-1/2 -translate-x-1/2 text-muted dark:text-night-muted" />
        </div>
        <div className="relative">
          <span className="absolute left-1/2 top-0 h-3 w-px bg-hairline dark:bg-night-line" />
          <span className="absolute left-0 right-1/2 top-3 h-px bg-hairline dark:bg-night-line" />
        </div>
      </div>

      <div className="flex justify-center">
        <GraphPill>End</GraphPill>
      </div>
    </div>
  </Frame>
);

/* ── The vault: three zones and one wire ─────────────────────────── */

const DEVICE_CHAIN = [
  { name: 'passphrase', detail: '' },
  { name: 'PBKDF2-SHA256', detail: '100,000 iterations · 16-byte salt' },
  { name: 'wrapping key', detail: '' },
  { name: 'AES-256-GCM unwrap', detail: 'holds the seal on the master key' },
  { name: 'master key', detail: '32 bytes, random' },
  { name: 'SecureStore / sessionStorage', detail: '' },
];

const SERVER_ROWS = [
  { name: 'users.salt', detail: '' },
  { name: 'users.wrapped_key', detail: '' },
  { name: 'user_data.data', detail: '{ e2ee, iv, content }' },
];

const Zone: React.FC<{
  index: string;
  label: string;
  children: React.ReactNode;
}> = ({ index, label, children }) => (
  <div className="flex min-w-0 flex-col">
    <div className="flex items-baseline gap-2 border-b border-hairline pb-1.5 dark:border-night-line">
      <span
        className={`font-mono ${MICRO} tabular-nums tracking-[0.08em] text-jade dark:text-night-jade`}
      >
        {index}
      </span>
      <span className={`font-mono ${MICRO} uppercase tracking-[0.16em] text-ink dark:text-bone`}>
        {label}
      </span>
    </div>
    <div className="mt-2.5 flex flex-1 flex-col">{children}</div>
  </div>
);

/** A vertical chain: hairline rule, a tick per node, detail in the small register. */
const ChainRow: React.FC<{ name: string; detail: string; last?: boolean }> = ({
  name,
  detail,
  last,
}) => (
  <li
    className={`relative grow border-l border-hairline pl-3 dark:border-night-line ${
      last ? '' : 'pb-2.5'
    }`}
  >
    <span
      aria-hidden="true"
      className="absolute -left-[2px] top-[6px] h-[3px] w-[3px] rounded-full bg-ink/30 dark:bg-bone/40"
    />
    <p className="font-mono text-[12px] leading-tight text-ink dark:text-bone 3xl:text-[13px] 4xl:text-[13.5px]">
      {name}
    </p>
    {detail ? (
      <p
        className={`mt-1 break-words font-mono ${MICRO} leading-[1.55] text-muted dark:text-night-muted`}
      >
        {detail}
      </p>
    ) : null}
  </li>
);

const CitadelFigure: React.FC<{ variant: Variant }> = ({ variant }) => (
  <Frame label="The vault" meta="03 zones · 01 wire" variant={variant}>
    <div className="grid gap-y-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)_minmax(0,0.85fr)] lg:gap-x-5 3xl:gap-x-6">
      <Zone index="01" label="Device">
        <ol>
          {DEVICE_CHAIN.map((step, index) => (
            <ChainRow key={step.name} {...step} last={index === DEVICE_CHAIN.length - 1} />
          ))}
        </ol>
        <p
          className={`mt-2 border-t border-dashed border-hairline pt-2 font-mono ${MICRO} uppercase leading-[1.5] tracking-[0.1em] text-ink/80 dark:border-night-line dark:text-bone/80`}
        >
          records decrypted in memory
        </p>
      </Zone>

      <div className="flex min-w-0 flex-col">
        <div className="flex items-baseline gap-2 border-b border-hairline pb-1.5 dark:border-night-line">
          <span
            className={`font-mono ${MICRO} tabular-nums tracking-[0.08em] text-jade dark:text-night-jade`}
          >
            02
          </span>
          <span className={`font-mono ${MICRO} uppercase tracking-[0.16em] text-ink dark:text-bone`}>
            The wire
          </span>
        </div>

        <div className="mt-2.5 flex flex-1 flex-col justify-center">
          <span
            aria-hidden="true"
            className="mt-2 flex w-4 flex-col items-center text-ink/35 dark:text-bone/40 lg:hidden"
          >
            <span className="h-3.5 w-px border-l border-dashed border-ink/30 dark:border-bone/35" />
            <svg viewBox="0 0 10 7" className="h-1.5 w-2.5">
              <path
                d="M1 1l4 4 4-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span
            aria-hidden="true"
            className="hidden items-center text-ink/35 dark:text-bone/40 lg:flex"
          >
            <span className="h-px flex-1 border-t border-dashed border-ink/30 dark:border-bone/35" />
            <svg viewBox="0 0 8 10" className="h-2.5 w-2 shrink-0">
              <path
                d="M1 1l5 4-5 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <p className={`mt-3 font-mono ${NOTE} leading-[1.55] text-muted dark:text-night-muted`}>
            salt + wrapped key + ciphertext cross.
          </p>
          <p className={`mt-1.5 font-mono ${NOTE} font-medium leading-[1.55] text-ink dark:text-bone`}>
            The passphrase and the master key do not.
          </p>
          <p
            className={`mt-2.5 border-l border-dashed border-ink/30 pl-2.5 font-mono ${NOTE} leading-[1.6] text-ink/85 dark:border-bone/30 dark:text-bone/85`}
          >
            The passphrase is sent at login, so this protects a stolen database — not a
            compromised server.
          </p>
        </div>
      </div>

      <Zone index="03" label="Server">
        <ol>
          {SERVER_ROWS.map((row, index) => (
            <ChainRow key={row.name} {...row} last={index === SERVER_ROWS.length - 1} />
          ))}
        </ol>
        <p
          className={`mt-2 border-t border-dashed border-hairline pt-2 font-mono ${MICRO} uppercase leading-[1.5] tracking-[0.1em] text-muted dark:border-night-line dark:text-night-muted`}
        >
          cannot decrypt
        </p>
      </Zone>
    </div>

    <div className="mt-4 border-t border-dashed border-hairline pt-3 dark:border-night-line">
      <div className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
        <p
          className={`border-l-2 border-jade/60 pl-2.5 font-mono ${NOTE} leading-[1.5] text-ink dark:border-night-jade/60 dark:text-bone`}
        >
          decrease item count <span className="text-muted dark:text-night-muted">→</span>{' '}
          <span className="text-jade dark:text-night-jade">400</span>
        </p>
        <p
          className={`border-l-2 border-jade/60 pl-2.5 font-mono ${NOTE} leading-[1.5] text-ink dark:border-night-jade/60 dark:text-bone`}
        >
          stale version <span className="text-muted dark:text-night-muted">→</span>{' '}
          <span className="text-jade dark:text-night-jade">409</span>
        </p>
      </div>
      <p
        className={`mt-2 pl-2.5 font-mono ${NOTE} leading-[1.55] text-muted dark:text-night-muted`}
      >
        inside a transaction, after SELECT … FOR UPDATE
      </p>
    </div>
  </Frame>
);

/* ── The ePub archive: a zip, two contents formats, a batch ───────── */

const ARCHIVE_FILES = [
  { name: 'mimetype', detail: 'application/epub+zip — first entry in the zip' },
  { name: 'META-INF/container.xml', detail: 'points at the package document' },
  { name: 'content.opf', detail: 'manifest of every file in the book' },
  { name: 'spine', detail: 'reading order, resolved against the OPF' },
];

const TOC_FORMATS = [
  { name: 'nav.xhtml', detail: 'ePub 3 · epub:type="toc"' },
  { name: 'toc.ncx', detail: 'ePub 2 · navMap' },
];

const BATCH_STEPS = [
  { name: 'one zip of books', detail: 'the input is an archive, not a file' },
  { name: 'one book at a time', detail: 'opened, walked, rewritten, re-zipped' },
  { name: 'per-book try/catch', detail: 'a malformed file is copied through unchanged' },
];

/** A zone heading inside a plate: index, label, one hairline. */
const SubHead: React.FC<{ index: string; label: string; className?: string }> = ({
  index,
  label,
  className = '',
}) => (
  <div
    className={`flex items-baseline gap-2 border-b border-hairline pb-1.5 dark:border-night-line ${className}`}
  >
    <span
      className={`font-mono ${MICRO} tabular-nums tracking-[0.08em] text-jade dark:text-night-jade`}
    >
      {index}
    </span>
    <span className={`font-mono ${MICRO} uppercase tracking-[0.16em] text-ink dark:text-bone`}>
      {label}
    </span>
  </div>
);

const ArchiveFigure: React.FC<{ variant: Variant }> = ({ variant }) => (
  <Frame label="The archive" meta="01 zip · 02 formats" variant={variant}>
    <SubHead index="01" label="The container" />
    <ol className={`mt-2.5 ${variant === 'card' ? 'flex min-h-0 flex-1 flex-col' : ''}`}>
      {ARCHIVE_FILES.map((file, index) => (
        <ChainRow key={file.name} {...file} last={index === ARCHIVE_FILES.length - 1} />
      ))}
    </ol>

    <SubHead index="02" label="The contents" className="mt-5" />
    <div className="mt-2.5 grid grid-cols-2 gap-3">
      {TOC_FORMATS.map((format) => (
        <div
          key={format.name}
          className="border-l border-hairline pl-2.5 dark:border-night-line"
        >
          <p className="font-mono text-[12px] leading-tight text-ink dark:text-bone">
            {format.name}
          </p>
          <p
            className={`mt-1 break-words font-mono ${MICRO} uppercase leading-[1.35] tracking-[0.06em] text-muted dark:text-night-muted`}
          >
            {format.detail}
          </p>
        </div>
      ))}
    </div>
    <p className={`mt-3 font-mono ${NOTE} leading-[1.6] text-muted dark:text-night-muted`}>
      The nav document is tried first, then the NCX. Counts are written into the chapter
      titles in place, and only the changed parts are re-zipped.
    </p>

    <SubHead index="03" label="Batch" className="mt-5" />
    <ul className="mt-1">
      {BATCH_STEPS.map((step, index) => (
        <li
          key={step.name}
          className={`grid gap-x-3 gap-y-1 border-b border-hairline py-2.5 dark:border-night-line sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-baseline ${
            index === BATCH_STEPS.length - 1 ? 'border-b-0 pb-0' : ''
          }`}
        >
          <p className="font-mono text-[12px] leading-tight text-ink dark:text-bone">{step.name}</p>
          <p className={`font-mono ${MICRO} leading-[1.5] text-muted dark:text-night-muted`}>
            {step.detail}
          </p>
        </li>
      ))}
    </ul>
  </Frame>
);

/* ── The asset canvas: one read, one scale rule, two bundles ──────── */

const FitFrame: React.FC<{ tall?: boolean; caption: string; fill?: boolean }> = ({
  tall,
  caption,
  fill,
}) => (
  <figure className={`min-w-0 ${fill ? 'flex flex-col' : ''}`}>
    <div
      aria-hidden="true"
      className={`relative border border-hairline bg-paper/50 dark:border-night-line dark:bg-night/40 ${
        fill ? 'min-h-[84px] flex-1' : 'aspect-[4/3]'
      }`}
    >
      <span
        className={
          tall
            ? 'absolute bottom-2 left-1/2 top-2 w-[46%] -translate-x-1/2 border border-dashed border-jade/70 dark:border-night-jade/70'
            : 'absolute inset-x-2 top-1/2 h-[46%] -translate-y-1/2 border border-dashed border-jade/70 dark:border-night-jade/70'
        }
      />
    </div>
    <figcaption
      className={`mt-2 font-mono ${MICRO} uppercase leading-tight tracking-[0.06em] text-muted dark:text-night-muted`}
    >
      {caption}
    </figcaption>
  </figure>
);

const CanvasFigure: React.FC<{ variant: Variant }> = ({ variant }) => (
  <Frame label="The canvas" meta="01 read · 08 sizes" variant={variant}>
    <SubHead index="01" label="The source" />
    <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <p className="font-mono text-[12px] leading-tight text-ink dark:text-bone">logo.png</p>
      <p
        className={`font-mono ${MICRO} uppercase leading-tight tracking-[0.06em] text-muted dark:text-night-muted`}
      >
        one file · read once
      </p>
    </div>
    <p className={`mt-2 font-mono ${NOTE} leading-[1.6] text-muted dark:text-night-muted`}>
      Every pixel is compared against one tolerance, and near-white becomes transparent. The
      pass runs once, not once per output size.
    </p>

    <SubHead index="02" label="The fit" className="mt-4" />
    <div
      className={`mt-2.5 grid grid-cols-2 gap-3 ${variant === 'card' ? 'min-h-0 flex-1' : ''}`}
    >
      <FitFrame caption="wide source" fill={variant === 'card'} />
      <FitFrame tall caption="tall source" fill={variant === 'card'} />
    </div>
    <ul className="mt-3 space-y-1.5 font-mono text-[12px] leading-tight text-ink dark:text-bone">
      <li>scale = min(w / W, h / H)</li>
      <li>draw centred · pad the short side</li>
      <li className="text-muted dark:text-night-muted">no crop · no stretch</li>
    </ul>

    <SubHead index="03" label="The output" className="mt-4" />
    <div className="mt-2.5 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
      <p
        className={`flex items-baseline justify-between gap-2 border-l border-hairline pl-2.5 font-mono ${MICRO} uppercase leading-tight tracking-[0.06em] text-ink dark:border-night-line dark:text-bone`}
      >
        PWA set <span className="text-muted dark:text-night-muted">zip</span>
      </p>
      <p
        className={`flex items-baseline justify-between gap-2 border-l border-hairline pl-2.5 font-mono ${MICRO} uppercase leading-tight tracking-[0.06em] text-ink dark:border-night-line dark:text-bone`}
      >
        extension set <span className="text-muted dark:text-night-muted">zip</span>
      </p>
      <p
        className={`flex items-baseline justify-between gap-2 border-l border-hairline pl-2.5 font-mono ${MICRO} uppercase leading-tight tracking-[0.06em] text-ink dark:border-night-line dark:text-bone`}
      >
        icon.svg <span className="text-muted dark:text-night-muted">wrapper</span>
      </p>
    </div>
    <p className={`mt-2.5 font-mono ${NOTE} leading-[1.6] text-ink/85 dark:text-bone/85`}>
      Object URLs are revoked after download, and the file never leaves the tab.
    </p>
  </Frame>
);

/* ── The task board: one array, three columns, one AI path ────────── */

const BOARD_COLUMNS: ReadonlyArray<{ name: string; cards: number }> = [
  { name: 'To Do', cards: 3 },
  { name: 'In Progress', cards: 2 },
  { name: 'Done', cards: 1 },
];

const BOARD_STATES = ['loading', 'error', 'empty', 'suggestions'];

const SUGGESTION_RULES = [
  { name: 'new ids', detail: 'the subtask is a task, not a child record' },
  { name: 'parent due date', detail: 'inherited, not recalculated' },
  { name: 'Medium priority', detail: 'the default when nothing else says otherwise' },
  { name: 'To Do', detail: 'the column it lands in' },
];

const BoardFigure: React.FC<{ variant: Variant }> = ({ variant }) => (
  <Frame label="The board" meta="01 array · 03 columns" variant={variant}>
    <SubHead index="01" label="Three columns" />
    <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border border-hairline px-2.5 py-2 dark:border-night-line">
      <span className="font-mono text-[12px] leading-tight text-ink dark:text-bone">tasks[]</span>
      <span
        className={`font-mono ${MICRO} leading-tight tracking-[0.04em] text-muted dark:text-night-muted`}
      >
        status · createdAt
      </span>
    </div>
    <div
      className={`mt-2.5 grid grid-cols-3 gap-2 ${variant === 'card' ? 'min-h-0 flex-1' : ''}`}
    >
      {BOARD_COLUMNS.map((column) => (
        <div
          key={column.name}
          className="flex flex-col border border-hairline bg-paper/50 dark:border-night-line dark:bg-night/40"
        >
          <p
            className={`border-b border-hairline px-1.5 py-2 font-mono ${MICRO} uppercase leading-tight tracking-[0.06em] text-ink dark:border-night-line dark:text-bone`}
          >
            {column.name}
          </p>
          <div
            aria-hidden="true"
            className={`space-y-1.5 p-1.5 ${variant === 'card' ? 'flex-1' : ''}`}
          >
            {Array.from({ length: column.cards }).map((_, index) => (
              <span
                key={index}
                className="block h-2.5 w-full border border-hairline bg-surface dark:border-night-line dark:bg-night-surface"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
    <p className={`mt-2.5 font-mono ${MICRO} leading-[1.5] text-muted dark:text-night-muted`}>
      tasks.filter(status).sort(createdAt desc)
    </p>
    <p className={`mt-1.5 font-mono ${NOTE} leading-[1.6] text-muted dark:text-night-muted`}>
      A drag changes one field, and every column reads the same array — so the counts cannot
      drift from the cards.
    </p>

    <SubHead index="02" label="The AI path" className="mt-4" />
    <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="font-mono text-[12px] leading-tight text-ink dark:text-bone">task</span>
      <span aria-hidden="true" className="text-muted dark:text-night-muted">
        →
      </span>
      <span className="font-mono text-[12px] leading-tight text-ink dark:text-bone">proxy</span>
      <span aria-hidden="true" className="text-muted dark:text-night-muted">
        →
      </span>
      <span className="font-mono text-[12px] leading-tight text-jade dark:text-night-jade">
        2–5 subtasks
      </span>
    </div>
    <p
      className={`mt-2 font-mono ${MICRO} uppercase leading-[1.5] tracking-[0.06em] text-muted dark:text-night-muted`}
    >
      four states, one panel
    </p>
    <ul className="mt-1.5 flex flex-wrap gap-1.5">
      {BOARD_STATES.map((state) => (
        <li
          key={state}
          className={`border border-hairline px-1.5 py-[3px] font-mono ${MICRO} uppercase leading-none tracking-[0.06em] text-muted dark:border-night-line dark:text-night-muted`}
        >
          {state}
        </li>
      ))}
    </ul>

    <SubHead index="03" label="The handoff" className="mt-4" />
    <ul className="mt-1">
      {SUGGESTION_RULES.map((rule, index) => (
        <li
          key={rule.name}
          className={`grid gap-x-3 gap-y-1 border-b border-hairline py-2.5 dark:border-night-line sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline ${
            index === SUGGESTION_RULES.length - 1 ? 'border-b-0' : ''
          }`}
        >
          <p className="font-mono text-[12px] leading-tight text-ink dark:text-bone">{rule.name}</p>
          <p className={`font-mono ${MICRO} leading-[1.5] text-muted dark:text-night-muted`}>
            {rule.detail}
          </p>
        </li>
      ))}
    </ul>
    <p className={`mt-2 font-mono ${NOTE} leading-[1.6] text-ink/85 dark:text-bone/85`}>
      From then on they are ordinary cards: there is no AI task type and no separate rendering
      path.
    </p>
  </Frame>
);

/* ── Export ──────────────────────────────────────────────────────── */

interface ProjectVisualProps {
  kind: VisualKind;
  variant?: Variant;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ kind, variant = 'card' }) => {
  if (kind === 'pipeline') return <PipelineFigure variant={variant} />;
  if (kind === 'citadel') return <CitadelFigure variant={variant} />;
  if (kind === 'tutorial') return <TutorialFigure variant={variant} />;
  if (kind === 'similarity') return <SimilarityFigure variant={variant} />;
  if (kind === 'archive') return <ArchiveFigure variant={variant} />;
  if (kind === 'canvas') return <CanvasFigure variant={variant} />;
  if (kind === 'board') return <BoardFigure variant={variant} />;
  return <GraphFigure variant={variant} />;
};


import React from 'react';
import type { AppDefinition } from '../types';
import { CATEGORY_LABELS, formatIndex, indexOfApp } from '../constants';
import { useModalBehavior } from '../hooks/useModalBehavior';
import { CloseIcon } from './icons/CloseIcon';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';

interface DescriptionModalProps {
  app: AppDefinition | null;
  onClose: () => void;
  onOpenStudy: (id: string) => void;
}

/** Detail sheet for a single tool: what it is, what it does, how to open it. */
export const DescriptionModal: React.FC<DescriptionModalProps> = ({
  app,
  onClose,
  onOpenStudy,
}) => {
  const panelRef = useModalBehavior<HTMLDivElement>(!!app, onClose);

  if (!app) return null;

  const caseStudyId = app.caseStudyId;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6">
      <div
        className="fade-in absolute inset-0 bg-ink/30 backdrop-blur-[3px] dark:bg-black/65"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="app-dialog-title"
        aria-describedby="app-dialog-summary app-dialog-detail"
        tabIndex={-1}
        className="panel-in relative z-10 flex max-h-[92dvh] w-full max-w-[560px] flex-col overflow-hidden rounded-t-[4px] border border-hairline bg-surface shadow-[0_30px_80px_-24px_rgba(26,23,33,0.5)] focus-visible:outline-none dark:border-night-line dark:bg-night-surface dark:shadow-[0_30px_100px_-18px_rgba(0,0,0,0.85)] sm:rounded-[3px] 3xl:max-w-[620px]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3 dark:border-night-line">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted dark:text-night-muted">
            {formatIndex(indexOfApp(app.id))} / {CATEGORY_LABELS[app.category]}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="tap -mr-1.5 flex h-7 w-7 items-center justify-center rounded-[2px] text-muted transition-colors duration-200 hover:bg-ink/[0.06] hover:text-ink active:bg-ink/10 dark:text-night-muted dark:hover:bg-bone/10 dark:hover:text-bone dark:active:bg-bone/15"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 sm:py-7 3xl:px-8 3xl:py-8">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-[3px] border border-black/[0.07] bg-[#FBF8F2] shadow-[inset_0_1px_2px_rgba(26,23,33,0.06)] 3xl:h-[72px] 3xl:w-[72px]">
            <img
              src={app.iconUrl}
              alt=""
              width={44}
              height={44}
              loading="lazy"
              decoding="async"
              className="h-11 w-11 object-contain 3xl:h-12 3xl:w-12"
            />
          </div>

          <h2
            id="app-dialog-title"
            className="mt-5 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.025em] text-ink dark:text-bone"
          >
            {app.title}
          </h2>

          <p
            id="app-dialog-summary"
            className="mt-2 text-[14.5px] leading-snug text-muted dark:text-night-muted 3xl:text-[15.5px]"
          >
            {app.description}
          </p>

          <hr className="my-5 h-px w-full border-0 bg-hairline dark:bg-night-line" />

          <p
            id="app-dialog-detail"
            className="text-[14.5px] leading-[1.7] text-ink/80 dark:text-bone/80 3xl:text-[15.5px]"
          >
            {app.longDescription}
          </p>

          {caseStudyId || app.repoUrl ? (
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline pt-4 dark:border-night-line">
              {caseStudyId ? (
                <button
                  type="button"
                  onClick={() => onOpenStudy(caseStudyId)}
                  className="tap-block group inline-flex h-11 items-center gap-1.5 text-[12.5px] text-accent dark:text-night-accent"
                >
                  <span className="border-b border-accent/40 pb-0.5 transition-colors duration-200 group-hover:border-accent dark:border-night-accent/40 dark:group-hover:border-night-accent">
                    Read the case study
                  </span>
                  <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              ) : null}

              {app.repoUrl ? (
                <a
                  href={app.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-block inline-flex h-11 items-center font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-colors duration-200 hover:text-ink dark:text-night-muted dark:hover:text-bone"
                >
                  Source ↗
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
          ) : null}

          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted dark:text-night-muted">
            Same origin — opens in this tab
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-hairline px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 dark:border-night-line sm:flex-row sm:items-center sm:justify-end sm:pb-4">
          <button
            type="button"
            onClick={onClose}
            className="tap-block inline-flex h-10 items-center justify-center rounded-[2px] border border-hairline px-4 text-[13px] text-muted transition-colors duration-200 hover:border-ink/25 hover:text-ink active:bg-ink/[0.05] dark:border-night-line dark:text-night-muted dark:hover:border-bone/30 dark:hover:text-bone dark:active:bg-bone/10"
          >
            Close
          </button>
          <a
            href={app.href}
            className="tap-block group inline-flex h-10 items-center justify-center gap-2 rounded-[2px] bg-accent px-5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-accent/90 active:bg-accent/80 dark:bg-night-accent dark:text-night dark:hover:bg-night-accent/90 dark:active:bg-night-accent/80"
          >
            Launch app
            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
};

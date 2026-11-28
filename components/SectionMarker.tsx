import React from 'react';

interface SectionMarkerProps {
  number: string;
  label: string;
  trailing?: React.ReactNode;
}

/** Mono section rule — "01 — THE INDEX" with a hairline running to the margin. */
export const SectionMarker: React.FC<SectionMarkerProps> = ({ number, label, trailing }) => (
  <div className="flex items-center gap-4 sm:gap-5">
    <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-muted dark:text-night-muted 3xl:text-[12px]">
      {number} — {label}
    </span>
    <span aria-hidden="true" className="h-px flex-1 bg-hairline dark:bg-night-line" />
    {trailing ? (
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted 3xl:text-[12px]">
        {trailing}
      </span>
    ) : null}
  </div>
);

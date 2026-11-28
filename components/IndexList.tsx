import React from 'react';
import type { AppDefinition } from '../types';
import { indexOfApp } from '../constants';
import { ToolRow } from './ToolRow';

interface IndexListProps {
  apps: AppDefinition[];
  onInfo: (app: AppDefinition) => void;
}

/** The list view: a ruled ledger with a mono column header on desktop. */
export const IndexList: React.FC<IndexListProps> = ({ apps, onInfo }) => (
  <div className="border border-hairline bg-surface/40 dark:border-night-line dark:bg-night-surface/30">
    <div className="hidden border-b border-hairline dark:border-night-line md:grid md:grid-cols-[2.5rem_40px_minmax(0,1fr)_8.5rem_6rem] md:items-center md:gap-4 md:px-4 md:py-2.5 3xl:grid-cols-[3rem_52px_minmax(0,1fr)_11rem_8rem] 3xl:px-6 3xl:py-3.5">
      <span />
      <span />
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted 3xl:text-[12px]">Tool</span>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted 3xl:text-[12px]">Discipline</span>
      <span className="text-right font-mono text-[11px] uppercase tracking-[0.14em] text-muted dark:text-night-muted 3xl:text-[12px]">Launch</span>
    </div>

    {apps.map((app, i) => (
      <ToolRow
        key={app.id}
        app={app}
        index={indexOfApp(app.id)}
        onInfo={onInfo}
        delay={Math.min(i, 10) * 30}
      />
    ))}
  </div>
);

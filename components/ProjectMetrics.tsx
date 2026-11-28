import React from 'react';
import type { ProjectMetric } from '../data/projects';

interface ProjectMetricsProps {
  metrics: ProjectMetric[];
  size?: 'sm' | 'md' | 'lg';
  /** Two columns read better inside narrow editorial columns. */
  columns?: 2 | 4;
  className?: string;
}

/**
 * Figures in a ruled ledger: 2×2 on phones, a single row from sm up unless the
 * container is too narrow to carry four.
 */
export const ProjectMetrics: React.FC<ProjectMetricsProps> = ({
  metrics,
  size = 'md',
  columns = 4,
  className = '',
}) => {
  const value =
    size === 'sm'
      ? 'text-[14px]'
      : size === 'lg'
        ? 'text-[19px] 3xl:text-[23px]'
        : 'text-[16.5px] 3xl:text-[19px]';
  const label = 'text-[11px] 3xl:text-[12px]';
  const pad = size === 'sm' ? 'py-2' : size === 'lg' ? 'py-4 3xl:py-5' : 'py-3 3xl:py-3.5';

  const edgeFor = (index: number): string => {
    if (columns === 2) {
      return ['', 'border-l', 'border-t', 'border-l border-t'][index] ?? '';
    }
    return ['', 'border-l', 'border-t sm:border-t-0', 'border-l border-t sm:border-t-0'][index] ?? '';
  };

  return (
    <dl
      className={`grid grid-cols-2 border-y border-hairline dark:border-night-line ${
        columns === 4 ? 'sm:grid-cols-4' : ''
      } ${className}`}
    >
      {metrics.map((metric, index) => (
        <div
          key={metric.label}
          className={`${pad} ${index % 2 === 1 ? 'pl-3 pr-1' : 'pr-3'} ${edgeFor(
            index,
          )} flex flex-col-reverse justify-end gap-1.5 border-hairline dark:border-night-line ${
            columns === 4 ? 'sm:pl-3.5 sm:pr-2' : ''
          }`}
        >
          <dt
            className={`font-mono ${label} uppercase leading-tight tracking-[0.1em] text-muted dark:text-night-muted`}
          >
            {metric.label}
          </dt>
          <dd className={`font-mono ${value} leading-none tabular-nums text-ink dark:text-bone`}>
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
};

import React from 'react';
import type { AppDefinition } from '../types';
import { indexOfApp } from '../constants';
import { useSheetColumns } from '../hooks/useSheetColumns';
import { ContactCell, ToolCell } from './ToolCell';

interface IndexSheetProps {
  apps: AppDefinition[];
  /** The closing contact cell only appears on the unfiltered index. */
  showContact: boolean;
  onInfo: (app: AppDefinition) => void;
}

interface Slot {
  key: string;
  span: number;
  render: (edge: string) => React.ReactNode;
}

/**
 * The collection as a single bordered sheet: cells share hairlines, so the
 * grid reads as a printed index rather than a set of floating cards. The final
 * slot either spans the open tracks (contact) or is left as a ruled blank
 * (filtered views), so the sheet always closes as a rectangle.
 */
export const IndexSheet: React.FC<IndexSheetProps> = ({ apps, showContact, onInfo }) => {
  const columns = useSheetColumns();

  const slots: Slot[] = apps.map((app, index) => ({
    key: app.id,
    span: 1,
    render: (edge) => (
      <ToolCell
        app={app}
        index={indexOfApp(app.id)}
        onInfo={onInfo}
        delay={Math.min(index, 10) * 35}
        edge={edge}
      />
    ),
  }));

  if (showContact) {
    const span = columns - (apps.length % columns);
    slots.push({
      key: 'contact',
      span,
      render: (edge) => <ContactCell edge={edge} span={span} />,
    });
  } else {
    const fillers = (columns - (apps.length % columns)) % columns;
    for (let index = 0; index < fillers; index += 1) {
      slots.push({
        key: `blank-${index}`,
        span: 1,
        render: (edge) => (
          <div
            key={`blank-${index}`}
            aria-hidden="true"
            className={`border-hairline bg-paper/40 dark:border-night-line dark:bg-night/40 ${edge}`}
          />
        ),
      });
    }
  }

  const tracks = slots.reduce((total, slot) => total + slot.span, 0);
  const rows = Math.max(1, Math.round(tracks / columns));

  let cursor = 0;
  const cells = slots.map((slot) => {
    const start = cursor;
    cursor += slot.span;
    const endsRow = cursor % columns === 0 || cursor === tracks;
    const lastRow = Math.floor(start / columns) === rows - 1;
    const edge = `${endsRow ? '' : 'border-r'} ${lastRow ? '' : 'border-b'}`;
    return <React.Fragment key={slot.key}>{slot.render(edge)}</React.Fragment>;
  });

  return <div className="sheet">{cells}</div>;
};

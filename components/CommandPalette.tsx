import React, { useEffect, useMemo, useRef, useState } from 'react';
import { APPS, CATEGORY_LABELS, formatIndex, indexOfApp } from '../constants';
import { PROJECTS, type Project } from '../data/projects';
import { useModalBehavior } from '../hooks/useModalBehavior';
import type { AppDefinition } from '../types';
import { SearchIcon } from './icons/SearchIcon';
import { CloseIcon } from './icons/CloseIcon';
import { ArrowUpRightIcon } from './icons/ArrowUpRightIcon';
import { Kbd } from './Kbd';

type Entry =
  | { key: string; kind: 'project'; project: Project }
  | { key: string; kind: 'app'; app: AppDefinition };

interface Group {
  id: string;
  label: string;
  entries: Entry[];
}

const projectEntry = (project: Project): Entry => ({
  key: `project-${project.id}`,
  kind: 'project',
  project,
});

const appEntry = (app: AppDefinition): Entry => ({ key: `app-${app.id}`, kind: 'app', app });

/** Empty state: the studies that carry the argument, then the whole shelf. */
const SELECTED_WORK: Entry[] = PROJECTS.filter((project) => project.tier !== 'compact').map(
  projectEntry,
);
const ALL_TOOLS: Entry[] = APPS.map(appEntry);

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStudy: (id: string) => void;
}

/** Signature interaction: one field over both the work and the toolkit. */
export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenStudy,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useModalBehavior<HTMLDivElement>(isOpen, onClose, inputRef);

  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const groups = useMemo<Group[]>(() => {
    const needle = query.trim().toLowerCase();

    if (!needle) {
      return [
        { id: 'selected', label: 'Selected work', entries: SELECTED_WORK },
        { id: 'tools', label: 'The toolkit', entries: ALL_TOOLS },
      ];
    }

    const projects = PROJECTS.filter((project) =>
      `${project.title} ${project.kicker} ${project.tagline} ${project.summary} ${project.stack.join(' ')}`
        .toLowerCase()
        .includes(needle),
    ).map(projectEntry);

    const apps = APPS.filter((app) =>
      `${app.title} ${app.description} ${app.category}`.toLowerCase().includes(needle),
    ).map(appEntry);

    return [
      ...(projects.length ? [{ id: 'work', label: 'Work', entries: projects }] : []),
      ...(apps.length ? [{ id: 'tools', label: 'Tools', entries: apps }] : []),
    ];
  }, [query]);

  const flat = useMemo(() => groups.flatMap((group) => group.entries), [groups]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActive(0);
  }, [isOpen]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    const current = listRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    current?.scrollIntoView({ block: 'nearest' });
  }, [active, flat.length]);

  if (!isOpen) return null;

  const activeEntry = flat[active];
  const activeId = activeEntry ? `palette-option-${activeEntry.key}` : undefined;

  const activate = (entry: Entry) => {
    if (entry.kind === 'app') {
      window.location.assign(entry.app.href);
      return;
    }
    onClose();
    onOpenStudy(entry.project.id);
  };

  const move = (delta: number) => {
    if (flat.length === 0) return;
    setActive((current) => (current + delta + flat.length) % flat.length);
  };

  let cursor = -1;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-3 pt-[max(1rem,7dvh)] sm:px-4 sm:pt-[max(2rem,12dvh)]">
      <div
        className="fade-in absolute inset-0 bg-ink/25 backdrop-blur-[3px] dark:bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search work and tools"
        tabIndex={-1}
        className="panel-in relative z-10 w-full max-w-[640px] overflow-hidden rounded-[3px] border border-hairline bg-surface shadow-[0_28px_70px_-24px_rgba(26,23,33,0.45)] focus-visible:outline-none dark:border-night-line dark:bg-night-surface dark:shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] 3xl:max-w-[720px]"
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4 dark:border-night-line">
          <SearchIcon className="h-[18px] w-[18px] shrink-0 text-muted dark:text-night-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                move(1);
              } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                move(-1);
              } else if (event.key === 'Enter' && activeEntry) {
                event.preventDefault();
                activate(activeEntry);
              }
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-activedescendant={activeId}
            aria-autocomplete="list"
            aria-label="Search work and tools"
            placeholder="Search work and tools…"
            autoComplete="off"
            spellCheck={false}
            className="h-[58px] w-full min-w-0 bg-transparent text-[16px] text-ink placeholder:text-muted focus:outline-none dark:text-bone dark:placeholder:text-night-muted"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="tap flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] text-muted transition-colors hover:bg-ink/[0.06] hover:text-ink active:bg-ink/10 dark:text-night-muted dark:hover:bg-bone/10 dark:hover:text-bone dark:active:bg-bone/15"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={listRef}
          id="palette-results"
          role="listbox"
          aria-label="Work and tools"
          className="max-h-[min(56dvh,460px)] overflow-y-auto overscroll-contain py-1"
        >
          {flat.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="font-display text-[22px] italic leading-tight text-ink/80 dark:text-bone/80">
                Nothing matches “{query.trim()}”.
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted dark:text-night-muted">
                Try a tool, a study, or a stack item: epub, agents, MySQL, rollback.
              </p>
            </div>
          ) : (
            groups.map((group) => {
              const headingId = `palette-group-${group.id}`;

              return (
                <div key={group.id} role="group" aria-labelledby={headingId}>
                  <div
                    id={headingId}
                    className="px-4 pb-1 pt-2.5 font-mono text-[8px] uppercase tracking-[0.22em] text-muted dark:text-night-muted"
                  >
                    {group.label}
                  </div>

                  {group.entries.map((entry) => {
                    cursor += 1;
                    const index = cursor;
                    const isActive = index === active;

                    return (
                      <div
                        key={entry.key}
                        id={`palette-option-${entry.key}`}
                        role="option"
                        aria-selected={isActive}
                        data-active={isActive}
                        tabIndex={-1}
                        onMouseMove={() => {
                          if (!isActive) setActive(index);
                        }}
                        onClick={() => activate(entry)}
                        className={`relative flex cursor-pointer items-center gap-3 px-3.5 py-2 transition-colors duration-150 active:bg-accent/10 dark:active:bg-night-accent/15 ${
                          isActive ? 'bg-accent/[0.07] dark:bg-night-accent/[0.11]' : ''
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 w-[2px] bg-accent transition-opacity duration-150 dark:bg-night-accent ${
                            isActive ? 'opacity-100' : 'opacity-0'
                          }`}
                        />

                        <span className="w-5 shrink-0 font-mono text-[9px] tabular-nums tracking-[0.06em] text-muted dark:text-night-muted">
                          {entry.kind === 'app'
                            ? formatIndex(indexOfApp(entry.app.id))
                            : String(PROJECTS.indexOf(entry.project) + 1).padStart(2, '0')}
                        </span>

                        {entry.kind === 'app' ? (
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-black/[0.07] bg-[#FBF8F2]">
                            <img
                              src={entry.app.iconUrl}
                              alt=""
                              width={20}
                              height={20}
                              loading="lazy"
                              decoding="async"
                              className="h-5 w-5 object-contain"
                            />
                          </span>
                        ) : (
                          <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-[2px] border border-hairline px-1 font-mono text-[7.5px] tabular-nums text-muted dark:border-night-line dark:text-night-muted">
                            {entry.project.year}
                          </span>
                        )}

                        <span className="min-w-0 flex-1">
                          <span
                            className={`block truncate text-[14px] font-medium leading-snug ${
                              isActive ? 'text-accent dark:text-night-accent' : 'text-ink dark:text-bone'
                            }`}
                          >
                            {entry.kind === 'app' ? entry.app.title : entry.project.title}
                          </span>
                          <span className="block truncate text-[11.5px] leading-snug text-muted dark:text-night-muted">
                            {entry.kind === 'app'
                              ? entry.app.description
                              : `${entry.project.kicker} — ${entry.project.tagline}`}
                          </span>
                        </span>

                        <span className="hidden shrink-0 font-mono text-[8.5px] uppercase tracking-[0.16em] text-muted dark:text-night-muted sm:block">
                          {entry.kind === 'app' ? CATEGORY_LABELS[entry.app.category] : 'Case study'}
                        </span>

                        <ArrowUpRightIcon
                          className={`h-3.5 w-3.5 shrink-0 text-accent transition-opacity duration-150 dark:text-night-accent ${
                            isActive ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-hairline px-4 py-2.5 dark:border-night-line">
          <div className="hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted dark:text-night-muted sm:flex">
            <span className="flex items-center gap-1">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd>
              <span className="ml-0.5">navigate</span>
            </span>
            <span className="flex items-center gap-1">
              <Kbd>↵</Kbd>
              <span className="ml-0.5">open</span>
            </span>
            <span className="flex items-center gap-1">
              <Kbd>esc</Kbd>
              <span className="ml-0.5">close</span>
            </span>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted dark:text-night-muted sm:hidden">
            Tap to open
          </span>
          <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-muted dark:text-night-muted">
            {query.trim()
              ? `${flat.length} result${flat.length === 1 ? '' : 's'}`
              : `${ALL_TOOLS.length} tools · ${PROJECTS.length} studies`}
          </span>
        </div>
      </div>
    </div>
  );
};

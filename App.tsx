import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { SectionMarker } from './components/SectionMarker';
import { Toolbar } from './components/Toolbar';
import { IndexSheet } from './components/IndexSheet';
import { IndexList } from './components/IndexList';
import { CommandPalette } from './components/CommandPalette';
import { DescriptionModal } from './components/DescriptionModal';
import { CaseStudy } from './components/CaseStudy';
import { APPS, DISCIPLINES, spellCountTitle } from './constants';
import { projectById } from './data/projects';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { AppDefinition, FilterId, ViewMode } from './types';

/** Fixed, non-interactive atmosphere: faint rule grid, two washes, film grain. */
const BackgroundLayers: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <div className="bg-grid" />
    <div className="wash wash-violet" />
    <div className="wash wash-jade" />
    <div className="grain" />
  </div>
);

const isApplePlatform = (): boolean =>
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);

const toolkitTitle = `${spellCountTitle(APPS.length)} tools, one shelf.`;

const App: React.FC = () => {
  const [view, setView] = useLocalStorage<ViewMode>('launchpad:view', 'grid');
  const [filter, setFilter] = useState<FilterId>('all');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<AppDefinition | null>(null);
  const [studyId, setStudyId] = useState<string | null>(null);

  const shortcutLabel = useMemo(() => (isApplePlatform() ? '⌘K' : 'Ctrl K'), []);

  const visibleApps = useMemo(
    () => (filter === 'all' ? APPS : APPS.filter((app) => app.category === filter)),
    [filter],
  );

  const activeStudy = studyId ? projectById(studyId) ?? null : null;

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const openDetails = useCallback((app: AppDefinition) => setSelectedApp(app), []);
  const closeDetails = useCallback(() => setSelectedApp(null), []);
  const openStudy = useCallback((id: string) => {
    setSelectedApp(null);
    setStudyId(id);
  }, []);
  const closeStudy = useCallback(() => setStudyId(null), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        !!target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      // The dossier owns the screen; shortcuts stay out of its way.
      if (studyId) return;

      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }

      if (event.key === '/' && !typing && !document.querySelector('[aria-modal="true"]')) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [studyId]);

  return (
    <div id="top" className="relative min-h-[100dvh] bg-paper text-ink dark:bg-night dark:text-bone">
      <BackgroundLayers />

      <a
        href="#work"
        className="sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:border focus:border-accent focus:bg-surface focus:px-4 focus:py-2 focus:text-[13px] focus:text-ink dark:focus:bg-night-surface dark:focus:text-bone"
      >
        Skip to the work
      </a>

      <Header onOpenSearch={openPalette} shortcutLabel={shortcutLabel} />

      <main className="relative z-10">
        <Hero />
        <Work onOpenStudy={openStudy} />

        <section
          id="toolkit"
          aria-labelledby="toolkit-title"
          className="shell relative scroll-mt-20 border-t border-hairline pb-16 pt-12 dark:border-night-line lg:pb-24 lg:pt-16"
        >
          <SectionMarker
            number="02"
            label="The toolkit"
            trailing={`${APPS.length} tools · ${DISCIPLINES.length - 1} disciplines`}
          />

          <div className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h2
              id="toolkit-title"
              className="font-display text-[clamp(2rem,4.4vw,5rem)] font-medium leading-[1.02] tracking-[-0.028em] text-ink dark:text-bone lg:col-span-6 3xl:text-[5.75rem] 4xl:text-[6.25rem]"
            >
              {toolkitTitle.replace(/\.$/, '')}
              <span className="text-jade dark:text-night-jade">.</span>
            </h2>
            <p className="max-w-[48ch] text-[13.5px] leading-[1.7] text-muted dark:text-night-muted lg:col-span-5 lg:col-start-8 lg:text-right">
              The suite I use most weeks: reading aids, build utilities and AI experiments. All
              fifteen share one origin and open in this tab.
            </p>
          </div>

          <div className="mt-7">
            <Toolbar
              filter={filter}
              onFilterChange={setFilter}
              view={view}
              onViewChange={setView}
              shown={visibleApps.length}
            />
          </div>

          <div key={`${filter}-${view}`} className="mt-5 sm:mt-6">
            {view === 'grid' ? (
              <IndexSheet
                apps={visibleApps}
                showContact={filter === 'all'}
                onInfo={openDetails}
              />
            ) : (
              <IndexList apps={visibleApps} onInfo={openDetails} />
            )}
          </div>
        </section>

        <About />
      </main>

      <Footer />

      <CommandPalette isOpen={paletteOpen} onClose={closePalette} onOpenStudy={openStudy} />
      <DescriptionModal app={selectedApp} onClose={closeDetails} onOpenStudy={openStudy} />
      <CaseStudy project={activeStudy} onClose={closeStudy} onSelect={setStudyId} />
    </div>
  );
};

export default App;

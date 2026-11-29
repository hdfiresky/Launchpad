import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { ThemeProvider } from './hooks/useTheme';

/**
 * Build-time render of the page that ships in `#root`.
 *
 * The app is a client-rendered SPA, so without this the HTML a crawler, a
 * reader mode, or a text extractor receives is a title and an empty div.
 * The markup below is the real page: same components, same copy, same data.
 *
 * Pass a study id to render that study's page. A study page is the dossier
 * alone - no hero, no index, no about - because the dossier is an overlay and
 * the home page in front of it is 16,000 characters that a reader, or anything
 * extracting text, has to get past before reaching the case study. The build
 * writes one of these per study, so `/launchpad/work/<id>/` is a real file a
 * fetcher can read.
 *
 * The client still mounts with `createRoot`, so it replaces this tree rather
 * than hydrating it — no mismatch between the build-time clock or theme and
 * the visitor's, and nothing to keep in sync.
 */
export const renderRoot = (studyId: string | null = null): string =>
  renderToString(
    <ThemeProvider>
      <App initialStudyId={studyId} solo={!!studyId} />
    </ThemeProvider>,
  );

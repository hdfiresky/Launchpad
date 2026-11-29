import { DEPLOY_BASE } from './base';
import { projectById } from './data/projects';

declare global {
  interface ImportMeta {
    /**
     * Present in the client bundle (`vite define`) and absent when the config
     * and prerender run in Node, hence optional.
     */
    env?: { BASE_URL?: string };
  }
}

/**
 * The site lives under one base path, read from Vite rather than written again
 * here. `import.meta.env` does not exist at build time in Node, so the single
 * configured value is the fallback.
 */
export const BASE_PATH: string = (() => {
  const raw = import.meta.env?.BASE_URL ?? DEPLOY_BASE;
  return raw.endsWith('/') ? raw : `${raw}/`;
})();

export const HOME_TITLE = 'Riwader Nabhan N A — Full-stack developer';

export const studyTitle = (title: string): string =>
  `${title} — a case study · Riwader Nabhan N A`;

/** `/launchpad/work/<id>/` - trailing slash, one entry per study. */
export const studyPath = (id: string): string => `${BASE_PATH}work/${id}/`;

interface ClickLike {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  preventDefault: () => void;
}

/**
 * An anchor that opens the dossier in place and is still a real link. The href
 * is the study URL, so a crawler, a middle click or "open in new tab" gets the
 * prerendered page; only a plain left click is intercepted and handed to the
 * router. Without the href these controls were invisible to anything that
 * follows links.
 */
export const studyLink = (id: string, open: (id: string) => void) => ({
  href: studyPath(id),
  onClick: (event: ClickLike): void => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    open(id);
  },
});

const STUDY_SEGMENT = /^work\/([^/]+)\/?$/;

/**
 * The study a pathname points at, or `null` for the home route, a different
 * app on the same origin, or an id this build does not ship.
 */
export const studyIdFromPath = (pathname: string): string | null => {
  if (!pathname.startsWith(BASE_PATH)) return null;
  const match = pathname.slice(BASE_PATH.length).match(STUDY_SEGMENT);
  if (!match) return null;

  let id: string;
  try {
    id = decodeURIComponent(match[1]);
  } catch {
    return null;
  }
  return projectById(id) ? id : null;
};

/** The same question asked of the live document. Null during build renders. */
export const studyIdFromLocation = (): string | null =>
  typeof window === 'undefined' ? null : studyIdFromPath(window.location.pathname);

/**
 * True when the pathname is shaped like a study route, whether or not the id
 * exists — used to send an unknown id back to the home URL.
 */
export const isStudyPath = (pathname: string): boolean =>
  pathname.startsWith(BASE_PATH) &&
  STUDY_SEGMENT.test(pathname.slice(BASE_PATH.length));

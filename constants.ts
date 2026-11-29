import type { AppDefinition, Category, FilterId } from './types';

/**
 * An array of application definitions.
 * This is the central configuration for all the apps displayed on the homepage.
 * To add a new app, simply add a new object to this array following the AppDefinition interface.
 */
export const BASE_URL = 'https://problembuddy.com';

export const APPS: AppDefinition[] = [
  {
    id: 'dramaverse',
    title: 'Dramaverse',
    description: 'A viewing log for Asian dramas: rating, episode progress, a shortlist.',
    longDescription:
      'A viewing log for K-dramas and C-dramas: ratings, watch status, and a shortlist for the evenings when choosing takes longer than watching. Built as a PWA, so it works from the couch.',
    iconUrl: BASE_URL + '/dramaverse/pwa-512x512.webp',
    href: '/dramaverse/',
    category: 'explore',
    repoUrl: 'https://github.com/hdfiresky/Dramaverse',
    caseStudyId: 'dramaverse',
  },
  {
    id: 'novel-finder-pro',
    title: 'Novel Finder Pro',
    description: '16,770 translated web novels, filtered in the browser by genre, tag and rating.',
    longDescription:
      'Query thousands of translated web novels by title, genre, and status, then filter down to the few you would actually start tonight. Results open straight on the source site.',
    iconUrl: BASE_URL + '/novel-finder-pro/pwa-512x512.webp',
    href: '/novel-finder-pro/',
    category: 'read',
    repoUrl: 'https://github.com/hdfiresky/Novel-Finder-Pro',
    caseStudyId: 'novel-finder',
  },
  {
    id: 'novel-finder-lite',
    title: 'Novel Finder Lite',
    description: 'The same search and filters, deployed a second time against another catalogue.',
    longDescription:
      'Built after Pro from the same source: same components, same filters, same URL state, a different catalogue file. Two deployments, one codebase.',
    iconUrl: BASE_URL + '/novel-finder-lite/pwa-512x512.webp',
    href: '/novel-finder-lite/',
    category: 'read',
  },
  {
    id: 'asset-generator',
    title: 'Asset Generator Pro',
    description: 'One square image in, every PWA and extension icon size out, zipped.',
    longDescription:
      'Drop in a square image and get every icon size a PWA or browser extension asks for, zipped and named correctly. It removes a white background first and previews the result before you download.',
    iconUrl: BASE_URL + '/asset-generator/pwa-512x512.webp',
    href: '/asset-generator/',
    category: 'build',
    repoUrl: 'https://github.com/hdfiresky/Asset-Generator',
    caseStudyId: 'asset-generator',
  },
  {
    id: 'ai-powered-task-manager',
    title: 'AI-Powered Task Manager',
    description: 'A three-column board; Gemini splits a task too large to start into smaller ones.',
    longDescription:
      'Tasks move across To do, In progress, and Done. Paste in something too large to begin and the Gemini-backed helper proposes smaller steps. Everything else is an ordinary, fast kanban board.',
    iconUrl: BASE_URL + '/ai-powered-task-manager/pwa-512x512.webp',
    href: '/ai-powered-task-manager/',
    category: 'organize',
    repoUrl: 'https://github.com/hdfiresky/AI-Powered-Task-Manager',
    caseStudyId: 'task-manager',
  },
  {
    id: 'deploy-helper',
    title: 'Deploy Helper',
    description: 'The deploy scripts written down: zip, timestamped directory, symlink swap, one-step rollback.',
    longDescription:
      'The deploy setup behind these apps, written down: GitHub Actions, Nginx with a symlinked release directory, and a rollback that takes one command. Read it as a tutorial or copy the scripts.',
    iconUrl: BASE_URL + '/deploy-helper/pwa-512x512.png',
    href: '/deploy-helper/',
    category: 'build',
    repoUrl: 'https://github.com/hdfiresky/GitHub-deploy-helper',
    caseStudyId: 'platform',
  },
  {
    id: 'tutorial',
    title: 'Tutorial Generator',
    description: 'Five stages from topic to finished tutorial, with every handoff shown in a log.',
    longDescription:
      'Five stages between a topic and a finished tutorial. Each stage is its own request, and the activity log records what each one returned, which is the part worth reading.',
    iconUrl: BASE_URL + '/tutorial/pwa-512x512.webp',
    href: '/tutorial/',
    category: 'build',
    repoUrl: 'https://github.com/hdfiresky/Tutorials',
    caseStudyId: 'tutorials',
  },
  {
    id: 'playground',
    title: 'Agentic Flow',
    description: 'A node canvas for Gemini agents; each node passes its output to the next.',
    longDescription:
      'A visual canvas for multi-agent workflows. Drag agent nodes onto the board, connect them with keyword-labelled edges, and run a question through the graph. Every node has its own role prompt and calls Gemini; conditional edges route on the text the previous node returned.',
    iconUrl: '/launchpad/playground-icon.svg',
    href: '/playground/',
    category: 'build',
    repoUrl: 'https://github.com/hdfiresky/Agentic-Flow',
    caseStudyId: 'agentic-flow',
  },
  {
    id: 'epub-tagger',
    title: 'Epub Tagger',
    description: 'Reads an EPUB in the tab and proposes genre, tone and subject tags from its text.',
    longDescription:
      'Upload a book and the tagger proposes genre, tone, and subject tags from its text. Useful for libraries where filenames stopped being descriptive years ago. Files never leave the browser.',
    iconUrl: BASE_URL + '/epub-tagger/pwa-512x512.webp',
    href: '/epub-tagger/',
    category: 'read',
    repoUrl: 'https://github.com/hdfiresky/ePub-Genre-Finder',
    caseStudyId: 'epub-suite',
  },
  {
    id: 'epub-search',
    title: 'Epub Search',
    description: 'Full-text search inside one EPUB, with the surrounding context around each match.',
    longDescription:
      'Load an EPUB and search it like a document rather than a stack of pages. Matches come with surrounding context, so you can tell whether it is the passage you remembered.',
    iconUrl: BASE_URL + '/epub-search/pwa-512x512.webp',
    href: '/epub-search/',
    category: 'read',
    repoUrl: 'https://github.com/hdfiresky/ePub-Keyword-Counter',
    caseStudyId: 'epub-suite',
  },
  {
    id: 'oald-dictionary',
    title: 'OALD Dictionary',
    description: "The Oxford Advanced Learner's Dictionary, offline, as a PWA.",
    longDescription:
      'The ninth edition of the OALD, converted to JSON and shipped as an offline app. Lookups are instant and work on a plane. Install it once and it stays available.',
    iconUrl: BASE_URL + '/dict/icon-512x512.png',
    href: '/dict/',
    category: 'read',
  },
  {
    id: 'diary',
    title: 'Diary',
    description: 'A private journal with encrypted entries and no social features.',
    longDescription:
      'Write a few lines about the day and close the tab. Entries are encrypted before they are stored, and there is nothing to share, follow, or keep a streak of.',
    iconUrl: BASE_URL + '/diary/icon-512x512.png',
    href: '/diary/',
    category: 'organize',
  },
  {
    id: 'zenith',
    title: 'Zenith',
    description: 'Twenty-five productivity systems in one app, on Android and the web.',
    longDescription:
      'Tasks, habits, a focus timer, notes, a zettelkasten, budgets, a journal, a family tree, and enough modules to ignore most of them. It began as a web app and was rebuilt on Expo and React Native, so the same code runs as an Android app and a browser app against one encrypted vault.',
    iconUrl: BASE_URL + '/zenith/pwa-512x512.webp',
    href: '/zenith/',
    category: 'organize',
    caseStudyId: 'zenith',
  },
  {
    id: 'maths',
    title: 'Maths',
    description: 'Arithmetic drills across 40 stages, from 1–10 up to countdowns.',
    longDescription:
      'Progressive mental-arithmetic practice: addition and subtraction first, then multiplication and division, ending with countdown rounds. Sign in to keep your place across stages.',
    iconUrl: BASE_URL + '/maths/pwa-512x512.png',
    href: '/maths/',
    category: 'explore',
  },
  {
    id: 'speed',
    title: 'Speed',
    description: 'RSVP reading: one word per flash, with speed and chunk size adjustable.',
    longDescription:
      'Upload an ebook and read it in rapid serial visual presentation, one word per flash. There is no eye movement, so the pace is set by comprehension rather than by line length. Speed and chunk size are adjustable.',
    iconUrl: BASE_URL + '/speed/pwa-512x512.png',
    href: '/speed/',
    category: 'read',
  },
];

/** Display labels for each discipline, in filter-bar order. */
export const DISCIPLINES: ReadonlyArray<{ id: FilterId; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'read', label: 'Read' },
  { id: 'build', label: 'Build' },
  { id: 'organize', label: 'Organize' },
  { id: 'explore', label: 'Explore' },
];

export const CATEGORY_LABELS: Record<Category, string> = {
  read: 'Read',
  build: 'Build',
  organize: 'Organize',
  explore: 'Explore',
};

/** Live count for every filter, including the unfiltered index. */
export const FILTER_COUNTS: Record<FilterId, number> = {
  all: APPS.length,
  read: APPS.filter((app) => app.category === 'read').length,
  build: APPS.filter((app) => app.category === 'build').length,
  organize: APPS.filter((app) => app.category === 'organize').length,
  explore: APPS.filter((app) => app.category === 'explore').length,
};

/** One-based position of an app in the full index, independent of the active filter. */
export const indexOfApp = (id: string): number => APPS.findIndex((app) => app.id === id) + 1;

/** Two-digit index number, e.g. 7 → "07". */
export const formatIndex = (value: number): string => String(value).padStart(2, '0');

const NUMBER_WORDS = [
  'zero',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
  'eleven',
  'twelve',
  'thirteen',
  'fourteen',
  'fifteen',
  'sixteen',
  'seventeen',
  'eighteen',
  'nineteen',
  'twenty',
];

/** Spelled-out count for display copy, e.g. 15 → "fifteen". */
export const spellCount = (value: number): string => NUMBER_WORDS[value] ?? String(value);

/** Spelled-out count with an initial capital, for the start of a sentence. */
export const spellCountTitle = (value: number): string => {
  const word = spellCount(value);
  return word.charAt(0).toUpperCase() + word.slice(1);
};

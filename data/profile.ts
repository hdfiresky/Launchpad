/**
 * Identity and biography for the portfolio surface.
 * Every claim here is backed by the repositories in this monorepo.
 * Update contact details in one place.
 */
export const PROFILE = {
  /** Canonical legal-ish name: JSON-LD, metadata, mailto. */
  name: 'Riwader Nabhan N A',
  /** How the name is set in display type — one entry per line. */
  nameLines: ['Riwader', 'Nabhan', 'N A'],
  /** Monogram for the header mark and small caps. */
  monogram: 'RN',
  handle: 'hdfiresky',
  role: 'Full-stack developer',
  location: 'India · IST',
  email: 'admin@problembuddy.com',
  github: 'https://github.com/hdfiresky',
  since: '2025',
  /** Headline is split so the layout can control the line breaks. */
  headline: ['Fifteen apps in production.', 'Built and maintained alone.'],
  intro:
    'I build the whole path: React and React Native interfaces, Express and MySQL APIs, Gemini-backed agents, and the deploy script that ships them. The largest thing here is Zenith — twenty-five modules, an Android client and a web client, and a vault the server cannot read.',
  now: 'Building the next version of Problembuddy.',
  bio: [
    'I build small products end to end and then keep them running: the interface, the API, the schema and the deploy script. Most of what I know came from fixing them afterwards.',
    'Problembuddy is where that happens. Fifteen apps share one design language and one domain; ten of them go out through the same release script. Some are tools I use most weeks; some exist because I wanted to know how an EPUB is put together. The ones with backends have accounts; the ones without keep everything in the tab.',
    'I am better at the second half than the demo: auth that does not leak, migrations that survive a restart, a deploy that can be undone. I still get things wrong. Dramaverse asks before overwriting a review and does not ask before overwriting a favourite.',
  ],
} as const;

/** Three figures for the hero ledger — chosen for signal, not vanity. */
export const HERO_STATS = [
  { value: '15', label: 'Apps live' },
  { value: '84', label: 'Releases' },
  { value: '00', label: 'Trackers' },
] as const;

export interface SkillGroup {
  label: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['React 19', 'TypeScript', 'Vite', 'Tailwind', 'PWA / Workbox', 'Accessible interaction'],
  },
  {
    label: 'Mobile',
    items: ['React Native 0.88', 'Expo SDK 58', 'expo-router', 'Reanimated', 'SecureStore', 'Exact alarms'],
  },
  {
    label: 'Backend',
    items: ['Node / Express', 'MySQL 8', 'SQLite', 'FastAPI', 'JWT + HttpOnly', 'Socket.IO'],
  },
  {
    label: 'Security',
    items: ['AES-256-GCM', 'PBKDF2', 'Wrapped-key vaults', 'bcrypt', 'Rate limiting', 'Session design'],
  },
  {
    label: 'AI',
    items: ['Google Gemini', 'Multi-agent pipelines', 'Structured prompts', 'Search fallbacks', 'Key rotation'],
  },
  {
    label: 'Infrastructure',
    items: ['GitHub Actions', 'Nginx', 'Linux VPS', 'SSH / SCP', 'Docker', 'Git submodules'],
  },
  {
    label: 'Product',
    items: ['Editorial UI', 'Design systems', 'Command palettes', 'Data-dense interfaces'],
  },
];

export interface TimelineEntry {
  period: string;
  title: string;
  detail: string;
}

export const TIMELINE: TimelineEntry[] = [
  {
    period: '2025 · Summer',
    title: 'Started shipping in public',
    detail:
      'First repositories, first deployed pages, and the first time I had to fix something after shipping it.',
  },
  {
    period: '2025 · August',
    title: 'Nine apps and a deploy pipeline in one sprint',
    detail:
      'Fourteen–eighteenth August: the first version of the suite, the tag-driven release flow, and the dashboard that tracks both.',
  },
  {
    period: '2025 · September',
    title: 'Dramaverse went full-stack',
    detail:
      'MySQL schema and migrations, JWT cookie auth, Socket.IO sync, an admin console, and a weighted similarity engine.',
  },
  {
    period: '2025 · December',
    title: 'Novel Finder Pro',
    detail:
      'A 16,770-title catalogue with URL-driven filters and a two-stage recommender that stays responsive in the browser.',
  },
  {
    period: '2025 — 2026',
    title: 'Retired my own CI',
    detail:
      'Eighty-four releases through a tag-driven Actions pipeline was enough evidence that it cost more than the thing it wrapped. Replaced with a local build, a zip, an scp and one script on the server — same symlink contract, no deploy key in a third party.',
  },
  {
    period: '2026',
    title: 'Zenith became an Android app',
    detail:
      'The productivity web app was rebuilt on Expo and React Native: 25 modules behind one dynamic route, and an encrypted vault the server cannot read. Eleven tagged releases in three days.',
  },
  {
    period: '2026',
    title: 'Wider range',
    detail:
      'ePub parsing tools, an Android APK inspector, and the launchpad rebuilt as the portfolio you are reading.',
  },
];

/** Three notes on how it is built, and one on what is not finished. */
export const PRINCIPLES = [
  {
    title: 'The whole deploy is about thirty lines',
    body: 'It unpacks a zip, checks for index.html, copies the last release aside, moves a symlink and curls localhost. I can read all of it in under a minute.',
  },
  {
    title: 'Most tools never call a server',
    body: 'The icon generator, both ePub tools, the novel finder and the kanban board run in the tab. No upload, no account, no server round trip.',
  },
  {
    title: 'One origin, fifteen paths',
    body: 'Every app is a directory under problembuddy.com, so moving between them is a link rather than a login. This page exists to make that list readable.',
  },
];

export interface ExtraProject {
  title: string;
  year: string;
  detail: string;
  href: string;
  kind: string;
}

/** Work that sits outside the fifteen-app suite. */
export const ALSO_BUILT: ExtraProject[] = [
  {
    title: 'AI Bookmark Manager',
    year: '2025',
    detail: 'Gemini reads a URL, proposes a title and tags, and stores it. Runs local or against a SQLite-backed Node server.',
    href: 'https://github.com/hdfiresky/AI-Bookmark',
    kind: 'Full-stack',
  },
  {
    title: 'API Cache DevTool',
    year: '2025',
    detail: 'A Chrome/Edge extension that caches localhost API calls so hot reloads stop waiting on the backend.',
    href: 'https://github.com/hdfiresky/Devcache-Vanilla-JS',
    kind: 'Extension',
  },
  {
    title: 'AppInsight',
    year: '2026',
    detail: 'An Android app manager and APK extractor written against the bare SDK — no AndroidX, no Kotlin.',
    href: 'https://github.com/hdfiresky/AppInsight',
    kind: 'Android',
  },
  {
    title: 'Generation AI',
    year: '2025',
    detail: 'A persona-driven Gemini chat with a documented FastAPI + PostgreSQL backend in Docker Compose.',
    href: 'https://github.com/hdfiresky/Generation-AI',
    kind: 'AI',
  },
];

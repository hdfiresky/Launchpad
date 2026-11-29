/**
 * Case-study content. Every figure below was measured from the source tree or
 * the live deployment; no projected or invented numbers.
 *
 * Register: plain declarative sentences, concrete nouns, numbers doing the work.
 * Claims of judgement are kept out; anything unfinished is stated as unfinished.
 */

export type ProjectTier = 'lead' | 'feature' | 'compact';
export type ProjectVisual =
  | 'pipeline'
  | 'agents'
  | 'tutorial'
  | 'similarity'
  | 'citadel'
  | 'archive'
  | 'canvas'
  | 'board';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectHighlight {
  title: string;
  body: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'live' | 'source' | 'docs';
}

export interface ProjectCover {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  /** Links this study to an entry in the toolkit index. */
  appId?: string;
  title: string;
  kicker: string;
  year: string;
  tagline: string;
  summary: string;
  problem: string;
  approach: string;
  highlights: ProjectHighlight[];
  stack: string[];
  metrics: ProjectMetric[];
  links: ProjectLink[];
  cover?: ProjectCover;
  visual?: ProjectVisual;
  tier: ProjectTier;
  /** A short, honest deployment note, shown in small type. */
  note?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'zenith',
    appId: 'zenith',
    title: 'Zenith',
    kicker: 'Mobile · Full-stack · Flagship',
    year: '2025—2026',
    tier: 'lead',
    tagline:
      'Twenty-four productivity modules on Android and the web, backed by a vault the server cannot read.',
    summary:
      'Zenith holds tasks, habits, a focus timer, notes, a Zettelkasten, money, food and a family tree — twenty-four modules over one storage layer. It began as a Vite web app and was rebuilt on Expo and React Native, so the same TypeScript runs as an Android app and a browser app against the same encrypted vault.',
    problem:
      'Two problems, really. Productivity apps want your data on their server, and I wanted a database I control that still has accounts and sync. And twenty-four modules is where a codebase normally turns into twenty-four copies of the same list screen with small differences that drift apart.',
    approach:
      'Modules never touch the network or the database. They read and write through one storage service, which encrypts before it saves, keeps an encrypted mirror for offline reads, and reconciles versions. Every module is a component in a map keyed by id, reached through one dynamic route, so navigation, capture, notifications and conflict handling exist once in the shell.',
    highlights: [
      {
        title: 'What the encryption covers',
        body: 'PBKDF2-SHA256 at 100,000 iterations with a 16-byte salt turns the passphrase into a wrapping key. That key wraps a random 32-byte AES-256-GCM master key, stored as users.wrapped_key; records are { e2ee, iv, content } and the server never holds plaintext. What it does not cover: the client sends the passphrase at login, so a compromised server process could derive the key. It protects a stolen database, not a hostile host.',
      },
      {
        title: 'Twenty-four modules, one route',
        body: 'app/(app)/m/[module].tsx looks the id up in a Record and renders the component; an unknown id redirects. The shell around it is about 1,240 lines and holds the sidebar and dock, quick capture, the command palette, the session and the conflict dialog. A new module is one file and one entry. The largest are Slipbox at 2,308 lines and Notes at 1,253.',
      },
      {
        title: 'The count guard',
        body: 'A write sends the item count it expects and whether a decrease is allowed. If the new count is lower without permission the server returns 400 and refuses; if the client is behind it returns 409. Both checks run inside a transaction after SELECT … FOR UPDATE. The case this exists for is a client that loads empty and then syncs.',
      },
      {
        title: 'Offline is read-only',
        body: 'Every successful read writes an encrypted shadow copy locally, and the storage layer falls back to it when the network fails. Writes are not queued: a failed mutation rolls the in-memory cache back and the interface says it did not save. Collections retry a 409 by re-fetching and re-applying the caller modifier, up to three times; blob keys surface the conflict dialog instead.',
      },
      {
        title: 'Rebuilt without changing the payload',
        body: 'The first client was Vite and WebCrypto. The rewrite moved to Expo SDK 58, React Native 0.88 and @noble/ciphers with the same PBKDF2 parameters and the same { e2ee, iv, content } shape, so both clients read the same rows. Modules have been ported in both directions since, as each client improved.',
      },
    ],
    stack: [
      'React Native',
      'Expo',
      'TypeScript',
      'expo-router',
      'Express',
      'MySQL 8',
      'AES-256-GCM',
      'PBKDF2',
      'Gemini 2.5 Flash',
    ],
    metrics: [
      { value: '24', label: 'Modules' },
      { value: '28.5k', label: 'Lines of code' },
      { value: '11', label: 'API routes' },
      { value: '02', label: 'Clients, one vault' },
    ],
    links: [
      { label: 'Open the web client', href: 'https://problembuddy.com/zenith/', kind: 'live' },
    ],
    cover: {
      src: '/launchpad/work/zenith-deck.webp',
      alt: 'Zenith on Android: a quick-launch row of modules, a Today list with every habit kept, one finished task and a running focus timer, and four stat tiles for open loops, habit pulse, vault and relationships.',
      width: 720,
      height: 1280,
    },
    visual: 'citadel',
    note: 'The source is private. The Android build is an Expo prebuild; the web client is the earlier Vite app at /zenith/. Two endpoints the app calls — /collection and /batch — are not in the repo’s server, which lives on the VPS.',
  },
  {
    id: 'dramaverse',
    appId: 'dramaverse',
    title: 'Dramaverse',
    kicker: 'Full-stack · Catalogue',
    year: '2025',
    tier: 'lead',
    tagline: 'A drama tracker with real accounts, server-side filtering and sync between devices.',
    summary:
      'A catalogue of 5,759 Asian dramas with a per-episode viewing log. React on top, Express and MySQL underneath, a JWT in an HttpOnly cookie, and Socket.IO keeping open tabs in step. Filtering and the recommendation score run as SQL rather than in the browser.',
    problem:
      'A watchlist is easy to fake with localStorage. I wanted one that followed me from phone to laptop, that could filter five thousand titles without sending the whole file to the client, and that would not quietly overwrite a review written on the other device.',
    approach:
      'The catalogue query moved into MySQL: genre and tag includes and excludes, cast search, airdate overlap, allowlisted sorts. The client stayed optimistic and queued failed writes through Workbox. When two edits collided I chose to show both versions and let the person pick.',
    highlights: [
      {
        title: 'Filters compile to SQL',
        body: 'Search, rating, country, include and exclude genres and tags, cast and airdate overlap all become parameterised WHERE fragments over a JSON column, with JSON_TABLE for metadata. Sort keys are allowlisted, and popularity_rank is inverted before use because a lower rank is better — I had it backwards in the first version.',
      },
      {
        title: 'The session is the cookie',
        body: 'Login checks bcrypt, signs a 24-hour JWT and sets it HttpOnly with SameSite=Strict. The Socket.IO handshake reads that cookie instead of a token in the payload, so a socket cannot outlive the session that opened it. Client-emitted socket events are blocked; the room is server-push only.',
      },
      {
        title: 'Reviews collide, favourites do not',
        body: 'An episode review compares the client timestamp with the stored updated_at and returns 409 plus the server version, and the interface asks which one to keep. Status and favourite writes are not checked at all; last write wins. That gap is still open.',
      },
      {
        title: 'One transaction for the review and the status',
        body: 'Saving an episode review also advances the show: Plan to Watch becomes Watching, and the last episode becomes Completed. Both writes happen in one transaction with SELECT … FOR UPDATE, and each changed resource emits its own socket event.',
      },
      {
        title: 'Admin import with a way out',
        body: 'Uploads are chunked fifty rows at a time and compared against the database after canonicalising key order, so the preview can report new, updated, unchanged or error before anything is written. Import writes a timestamped backup first and upserts in a transaction; rollback restores the file and reseeds.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Express', 'MySQL 8', 'Socket.IO', 'JWT', 'Workbox'],
    metrics: [
      { value: '5,759', label: 'Titles' },
      { value: '29', label: 'API endpoints' },
      { value: '05', label: 'Domain tables' },
      { value: '7.3k', label: 'Lines of code' },
    ],
    links: [
      { label: 'Open live app', href: 'https://problembuddy.com/dramaverse/', kind: 'live' },
      { label: 'Source', href: 'https://github.com/hdfiresky/Dramaverse', kind: 'source' },
    ],
    cover: {
      src: '/launchpad/work/dramaverse.webp',
      alt: 'Dramaverse catalogue showing a five-column poster grid and the result count 5,759 dramas.',
      width: 1200,
      height: 750,
    },
  },
  {
    id: 'platform',
    title: 'The release pipeline',
    kicker: 'Platform · Release engineering',
    year: '2025—2026',
    tier: 'lead',
    tagline: 'One command ships one app: a zip, a timestamped directory, a symlink and a health check.',
    summary:
      'Ten apps on one VPS. A release is a timestamped directory; going live is a symlink swap and going back is moving the same symlink. It began as a tag-driven GitHub Actions pipeline, shipped 84 releases that way, and is now a local build, an scp and one sudo command.',
    problem:
      'The apps were being copied over live directories. A slow copy plus a refresh is a broken page for whoever is looking, and once it is broken the only way back is remembering what the folder looked like before. I wanted the deploy to never serve a half-written directory, to keep the last good one, and to go back without rebuilding.',
    approach:
      'Every release gets its own timestamped folder and Nginx points at a symlink. The script unpacks the zip, checks for index.html, copies the current target aside, moves the symlink, then curls localhost and logs the result. The first driver was GitHub Actions on an app/<alias>@<version> tag; the current one is a local build and one command on the server.',
    highlights: [
      {
        title: 'A release is a directory',
        body: 'The build lands in /var/www/releases/<app>/<timestamp> and is deleted again if index.html is missing. Only then does ln -sfn repoint the live path. Nothing is ever written into the directory Nginx is serving, so there is no window where a partial build is visible.',
      },
      {
        title: 'The tag-driven version',
        body: 'The tag named the app and version, an alias map resolved the submodule, Actions checked out with submodules, ran npm ci and the build, zipped dist, scp’d it to /tmp and called a restricted script. 84 releases across ten apps went out that way, each also publishing the app’s changelog as a GitHub Release and appending a row to a deployment dashboard.',
      },
      {
        title: 'Why I stopped using it',
        body: 'Every run cost a cold runner, a fresh install, a build, a zip, an upload, an SSH round trip, and a deploy key of mine in GitHub’s secret store. I was deploying often enough that the wait was the main cost of a one-line change. Moving the build back to my machine removed the runner, the install and the stored key; the release contract did not change.',
      },
      {
        title: 'The health check only logs',
        body: 'curl http://localhost/<app>/index.html runs immediately after the swap and writes pass or fail to /home/deploy/deploy.log. It does not revert. A failed check should move the symlink back to _previous without me reading the log first; that is not built yet.',
      },
      {
        title: 'Rollback copies, it does not rebuild',
        body: 'Before the swap the outgoing release is copied to _previous; rollback.sh points the symlink at that copy and logs the time. One level of history. The script also handles a live path that is a real directory rather than a symlink — an app from the older layout — by warning and clearing it instead of failing at ln.',
      },
    ],
    stack: ['Bash', 'Nginx', 'Linux VPS', 'SSH / SCP', 'GitHub Actions', 'Git submodules', 'ZIP'],
    metrics: [
      { value: '84', label: 'Releases shipped' },
      { value: '10', label: 'Apps on one VPS' },
      { value: '02', label: 'Deploy paths' },
      { value: '01', label: 'Rollback' },
    ],
    links: [
      {
        label: 'Read the deployment guide',
        href: 'https://problembuddy.com/deploy-helper/',
        kind: 'docs',
      },
    ],
    visual: 'pipeline',
    note: 'The monorepo and the server scripts are private; the scripts live on the VPS. Deploy Helper documents the automated version.',
  },
  {
    id: 'agentic-flow',
    appId: 'playground',
    title: 'Agentic Flow',
    kicker: 'AI · Visual builder',
    year: '2025',
    tier: 'feature',
    tagline: 'A canvas for wiring Gemini agents together, with the execution loop written by hand.',
    summary:
      'Drag agent nodes onto a 3,000×2,000 canvas and connect them with keyword-labelled edges. Running a question walks the graph from START to END: each node sends its role prompt and the previous output to Gemini, and a conditional node picks an outgoing edge by matching a keyword in the reply.',
    problem:
      'Agent builders usually keep the flow in configuration. I wanted to see the graph, change it by dragging, and know why a run stopped. That meant writing the executor and the canvas rather than wrapping a flow library.',
    approach:
      'The executor walks out-edges from START, validates cardinality as it goes and tracks visited nodes. Conditional routing is a substring match against the node’s keywords, not a model deciding, so a run can be explained afterwards. The canvas is React and SVG, and the pointer maths accounts for canvas scroll so a drag that leaves the viewport still works.',
    highlights: [
      {
        title: 'It stops',
        body: 'A visited set and an iteration cap of nodes.length + 10 mean a cycle cannot spin. A dangling edge, an unknown target, a missing outgoing edge on START or an agent, and an exception inside a node each halt the run, ring the node red and write the reason to the log.',
      },
      {
        title: 'Keyword routing, and its cost',
        body: 'A conditional agent takes the first outgoing edge whose conditionKeyword appears in the model output, case-insensitively. If the model paraphrases it, the flow stops. That is brittle, and it is also the only version where a branch could be explained after the fact.',
      },
      {
        title: 'Hit targets for thin lines',
        body: 'Edges are cubic beziers with a 20px transparent stroke behind each one, so a 1.5px curve is still clickable and deletable. Connecting is two clicks: arm a node, then click the target. END refuses more than one incoming edge, and START and agents refuse a second outgoing edge.',
      },
      {
        title: 'Grounding, per node',
        body: 'Turning on Google Search adds tools:[{googleSearch:{}}] to that node’s request. The returned groundingChunks become clickable source links on the node card and in the log, so a claim sits next to its citation.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'SVG', 'Gemini 2.5 Flash', '@google/genai', 'Vite'],
    metrics: [
      { value: '1.4k', label: 'Lines of code' },
      { value: '3k×2k', label: 'Canvas' },
      { value: '00', label: 'Graph libraries' },
      { value: '4', label: 'Failure guards' },
    ],
    links: [
      { label: 'Open live app', href: 'https://problembuddy.com/playground/', kind: 'live' },
      { label: 'Source', href: 'https://github.com/hdfiresky/Agentic-Flow', kind: 'source' },
    ],
    visual: 'agents',
    note: 'The graph lives in memory. A refresh loses the nodes and the run; there is no localStorage and no export. That is the first thing I would add.',
  },
  {
    id: 'tutorials',
    appId: 'tutorial',
    title: 'Tutorial Generator',
    kicker: 'AI · Orchestration',
    year: '2025',
    tier: 'feature',
    tagline: 'Five stages that outline, research, write and assemble a tutorial.',
    summary:
      'Give it a topic, an audience and a section count. One call decides whether the topic is time-sensitive, one returns a JSON outline with research flags, one fetches sources for the flagged headings, one writes each section with a short summary of the previous, and the client assembles the markdown.',
    problem:
      'Asking for a long tutorial in one prompt gets worse as the prompt grows. I wanted steps small enough to fail one at a time, and a research stage that degrades to a warning instead of taking the whole run with it.',
    approach:
      'Each stage has one job and a typed output. Research is caught per heading, so a failed fetch means a section without sources rather than a dead run. Context travels forward as the heading plus the first hundred characters of the previous section, which keeps each request small.',
    highlights: [
      {
        title: 'A plan, not a prompt',
        body: 'The outline comes back as JSON headings, some tagged (requires_search). The client strips the tag into a processing plan and runs research, write and assemble per heading, so the preview fills in one section at a time.',
      },
      {
        title: 'Research with two fallbacks',
        body: 'The designed backend fetches DuckDuckGo result pages with a desktop user agent and pulls links out of the uddg= redirects with XPath. If that throws it falls back to the Serper search API and lets Gemini summarise the snippets. If both fail the section is written without sources and the run continues.',
      },
      {
        title: 'Key rotation',
        body: 'A decorator wraps each Gemini call: catch ResourceExhausted, advance a shared key index under a threading.Lock, retry, and return 429 only when the pool is empty. It is about forty lines in the backend guide rather than a library.',
      },
      {
        title: 'The reading mode',
        body: 'The full-screen view traps focus, locks the page and closes on Escape. Paragraphs simplify on hover with an undo; RSVP plays at 100–600 WPM starting from the current selection; the tutorial downloads as markdown from a blob.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Gemini 2.5 Flash', 'FastAPI', 'Docker', 'lxml', 'Serper'],
    metrics: [
      { value: '05', label: 'Stages' },
      { value: '1.7k', label: 'Lines of code' },
      { value: '02', label: 'Search paths' },
      { value: '600', label: 'WPM ceiling' },
    ],
    links: [
      { label: 'Open client', href: 'https://problembuddy.com/tutorial/', kind: 'live' },
      { label: 'Source', href: 'https://github.com/hdfiresky/Tutorials', kind: 'source' },
      {
        label: 'Backend design',
        href: 'https://github.com/hdfiresky/Tutorials/blob/deploy/backend_setup_guide.md',
        kind: 'docs',
      },
    ],
    visual: 'tutorial',
    note: 'The public build runs the client only. The FastAPI proxy and the rotation decorator are written up in backend_setup_guide.md, and the API route returns 502 at the moment, so the app cannot generate anything there today.',
  },
  {
    id: 'novel-finder',
    appId: 'novel-finder-pro',
    title: 'Novel Finder Pro',
    kicker: 'Full-stack · Discovery',
    year: '2025',
    tier: 'feature',
    tagline: 'A 16,770-title catalogue searched in the browser.',
    summary:
      'Search translated web novels by title, genre, tag, rating and chapter count. Every filter set lives in the URL, so a filtered list is a link you can send. A recommendation panel scores candidates against a novel you pick. The catalogue is one 34 MB JSON file and the filtering happens on the client.',
    problem:
      'Thirty-four megabytes of JSON behind a filter box is a performance problem before it is a feature. And a recommendation is worth showing only if you can see why it was made.',
    approach:
      'Fetch once, cache the parsed array at module level, then memoise in three layers: the data, the filtered and sorted list, the page slice. Search is debounced and matches fields that were lower-cased once. The recommender pre-filters by author, genre and tag overlap before it tokenises descriptions, and caches the tokens per description.',
    highlights: [
      {
        title: 'The URL holds the state',
        body: 'Query keys are short — q, g_in, g_ex, t_in, t_ex, rating, chapters, sort, view, tab, modal — and defaults are omitted so a link stays readable. popstate re-parses, which makes back and forward behave like a filter interface should.',
      },
      {
        title: 'Three memo boundaries',
        body: 'The parsed catalogue, the filtered and sorted array, and the page slice are memoised separately, so typing does not re-sort 16,770 rows and paging does not re-filter them. Include and exclude use Sets built once, with every() and some().',
      },
      {
        title: 'Pre-filter before tokenising',
        body: 'Scoring every description against every novel is the expensive part. Author, genre and tag overlap shrink the pool first, then descriptions are tokenised with a stop-word list and compared. Weights are genres 1, tags 0.5, author 2, shared significant words 0.1, and the user’s sort breaks ties.',
      },
      {
        title: 'Data repaired at load',
        body: 'Chapter counts are re-derived from digits in the chapter title, because the source counts disagree with each other. Genre lists longer than ten entries are treated as scrape noise and dropped. Missing covers get a deterministic placeholder seeded from a hash of the title.',
      },
      {
        title: 'One API surface, two stores',
        body: 'The service layer branches on USE_BACKEND. Off, it writes to namespaced localStorage keys, including a base64 password - obfuscation on a device you already own, not security. On, it calls Express with bcrypt and a bearer token. Production ships with the flag off.',
      },
      {
        title: 'A second deployment from the same code',
        body: 'Lite was built after Pro from the same source and shipped as its own app on the same origin, pointed at a different catalogue of 17,395 titles. The components, the filters, the URL state and the memo boundaries are identical; what differs is the JSON it fetches. Two builds, two datasets, one codebase to maintain.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Workbox', 'Express', 'MySQL', 'JWT'],
    metrics: [
      { value: '16,770', label: 'Novels' },
      { value: '34 MB', label: 'Catalogue' },
      { value: '3.4k', label: 'Lines of code' },
      { value: '12', label: 'API endpoints' },
    ],
    links: [
      { label: 'Open live app', href: 'https://problembuddy.com/novel-finder-pro/', kind: 'live' },
      { label: 'Source', href: 'https://github.com/hdfiresky/Novel-Finder-Pro', kind: 'source' },
    ],
    visual: 'similarity',
    note: 'The Express/MySQL backend ships in the repo and is not switched on in production, so nothing leaves the browser.',
  },
  {
    id: 'asset-generator',
    appId: 'asset-generator',
    title: 'Asset Generator',
    kicker: 'Tools · Browser-only',
    year: '2025',
    tier: 'compact',
    tagline: 'One logo in, every icon size a manifest asks for, in the browser.',
    summary:
      'Load an image, remove the near-white background, preview the result, then generate PWA and extension icons at eight sizes and download them as two zip files. All of it is Canvas; the file never leaves the tab.',
    problem:
      'Icon sets are fiddly and easy to get subtly wrong. The generators that exist want an upload, and uploading a client logo to a stranger is not a trade I wanted to make for a tool I use often.',
    approach:
      'Read the pixels once, drop near-white to transparent against one tolerance, and draw each target canvas with the image scaled to fit and padded. Generate the blobs in batches, package them per platform, and revoke the object URLs after download.',
    highlights: [
      {
        title: 'One pass over the pixels',
        body: 'The knockout reads ImageData once and compares each pixel against a single tolerance, so the expensive step runs once per image rather than once per output size. The preview appears before any resizing starts.',
      },
      {
        title: 'Fitting without stretching',
        body: 'Each canvas is cleared, then the image is drawn at a scale of min(width ratio, height ratio) and centred. Transparent padding on the short side, no crop, no distortion.',
      },
      {
        title: 'The names have to be exact',
        body: 'Manifests are unforgiving about file names and sizes, so the PWA set and the extension set are generated separately and zipped separately, plus an SVG wrapper around the processed raster. A wrong name is a silent broken install.',
      },
      {
        title: 'Nothing to clean up',
        body: 'Object URLs are revoked after download and the canvas state lives in component memory, so the page leaves nothing behind and there is no server to leave it on.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Canvas 2D', 'JSZip', 'Vite', 'PWA'],
    metrics: [
      { value: '08', label: 'Icon sizes' },
      { value: '919', label: 'Lines of code' },
      { value: '00', label: 'Uploads' },
      { value: '02', label: 'ZIP bundles' },
    ],
    links: [
      { label: 'Open live app', href: 'https://problembuddy.com/asset-generator/', kind: 'live' },
      { label: 'Source', href: 'https://github.com/hdfiresky/Asset-Generator', kind: 'source' },
    ],
    visual: 'canvas',
  },
  {
    id: 'epub-suite',
    appId: 'epub-tagger',
    title: 'The ePub suite',
    kicker: 'Tools · File formats',
    year: '2025',
    tier: 'compact',
    tagline: 'Two browser tools that read, score and rewrite EPUB files in place.',
    summary:
      'An EPUB is a zip with a container file, an OPF manifest and a spine. Keyword Counter walks that chain, counts terms per chapter and writes the counts into the ePub 3 nav or the ePub 2 NCX before re-zipping. Genre Finder concatenates the spine and scores it against a hand-written lexicon.',
    problem:
      'Every tool I found wanted the book uploaded, or flattened it into plain text and handed back something that was no longer an ebook. I wanted to annotate a book I own without any of it leaving the machine.',
    approach:
      'Resolve archive-relative paths against a synthetic base URL, take only manifest entries that are actual text, and mutate only the XML that changed. Both table-of-contents formats are handled separately, because EPUB 3 uses nav.xhtml and EPUB 2 uses the NCX and they are not interchangeable.',
    highlights: [
      {
        title: 'Two table-of-contents formats',
        body: 'The editor looks for a nav document with epub:type="toc" first, then falls back to the NCX. Chapter titles gain their counts in place, and entries under a threshold can be dropped from the spine before the archive is rebuilt.',
      },
      {
        title: 'Scoring that can be traced',
        body: 'Eleven genres and thirty-five tags are scored against a lexicon of roughly three hundred terms, and the per-keyword hit list is kept. Every label in the result can be traced back to the words that earned it.',
      },
      {
        title: 'Batch with a blast radius',
        body: 'A zip of books is processed one at a time inside a per-book try/catch. A malformed file is copied through unchanged and the archive still finishes.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'JSZip', 'DOMParser', 'Vite', 'PWA'],
    metrics: [
      { value: '02', label: 'Apps' },
      { value: '11 / 35', label: 'Genres / tags' },
      { value: '1.6k', label: 'Lines of code' },
      { value: '00', label: 'Uploads' },
    ],
    links: [
      { label: 'Keyword Counter', href: 'https://problembuddy.com/epub-search/', kind: 'live' },
      { label: 'Genre Finder', href: 'https://problembuddy.com/epub-tagger/', kind: 'live' },
      {
        label: 'Source',
        href: 'https://github.com/hdfiresky/ePub-Keyword-Counter',
        kind: 'source',
      },
    ],
    visual: 'archive',
  },
  {
    id: 'task-manager',
    appId: 'ai-powered-task-manager',
    title: 'AI Task Manager',
    kicker: 'AI · Product',
    year: '2025',
    tier: 'compact',
    tagline: 'A three-column board that breaks a large task into smaller ones.',
    summary:
      'To Do, In Progress, Done, with priorities, due dates and drag-and-drop, persisted in localStorage. A task too big to start can be sent to a Gemini-backed endpoint that returns two to five subtasks, which are added as ordinary cards.',
    problem:
      'Large tasks sit at the top of a list for weeks. The useful thing a helper can do is not prioritise them but name the first few concrete steps, in a shape the board already understands.',
    approach:
      'Status is derived rather than stored per column: each column filters and sorts the same array, so a drag changes one field and the counts follow. The AI call is optional and typed — JSON mode on the server, Pydantic at the boundary — with separate loading, error, empty and suggestion states.',
    highlights: [
      {
        title: 'Columns are a filter',
        body: 'Each column renders tasks.filter(status).sort(createdAt desc) and updates status through one handler. Counts cannot drift from the cards because there is only one array.',
      },
      {
        title: 'The suggestion inherits',
        body: 'Accepted subtasks get new IDs, keep the parent due date, default to Medium priority and land in To Do. From then on they are ordinary tasks: there is no AI task type and no separate rendering path.',
      },
      {
        title: 'Persistence that survives bad data',
        body: 'The storage hook wraps JSON.parse and deletes the key if the stored value is corrupt, so a bad write does not blank the app on mount. Writes are caught, so a quota error logs instead of crashing.',
      },
      {
        title: 'Two versions of the AI call',
        body: 'The repo carries both a browser SDK version and a backend proxy version, separated by comment blocks. The shipped code points at the backend, which leaves the demo path as dead code rather than a switch. I would do that differently now.',
      },
    ],
    stack: ['React 19', 'TypeScript', 'Gemini 2.5 Flash', 'FastAPI', 'Pydantic', 'Vite'],
    metrics: [
      { value: '03', label: 'Columns' },
      { value: '2–5', label: 'Subtasks' },
      { value: '1.3k', label: 'Lines of code' },
      { value: '04', label: 'Suggestion states' },
    ],
    links: [
      {
        label: 'Open live app',
        href: 'https://problembuddy.com/ai-powered-task-manager/',
        kind: 'live',
      },
      {
        label: 'Source',
        href: 'https://github.com/hdfiresky/AI-Powered-Task-Manager',
        kind: 'source',
      },
    ],
    visual: 'board',
    note: 'The AI breakdown needs the FastAPI proxy described in the repo; the board itself works offline.',
  },
];

export const projectById = (id: string): Project | undefined =>
  PROJECTS.find((project) => project.id === id);

export const projectByAppId = (appId: string): Project | undefined =>
  PROJECTS.find((project) => project.appId === appId);

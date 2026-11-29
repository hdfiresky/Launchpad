/**
 * The one place the deployment path is written down.
 *
 * Vite's `base` comes from here, and so does the fallback the route helpers use
 * when `import.meta.env` does not exist (the build-time prerender in Node). The
 * browser reads the real value from Vite; nothing else spells the path out, so
 * moving the app to another path is a one-line change.
 */
export const DEPLOY_BASE = '/launchpad/';

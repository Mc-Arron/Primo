const routes = new Map();
let currentCleanup = null;

export function registerRoute(path, handler) {
  routes.set(path, handler);
}

export function navigate(path) {
  window.location.hash = path;
}

export function getParam(name) {
  const hash = window.location.hash.slice(1);
  const parts = hash.split('/');
  const routePattern = findMatchingRoute(hash);
  if (!routePattern) return null;
  const patternParts = routePattern.split('/');
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i] === ':' + name) return parts[i];
  }
  return null;
}

function findMatchingRoute(path) {
  // Exact match first
  if (routes.has(path)) return path;
  // Pattern match
  const pathParts = path.split('/');
  for (const pattern of routes.keys()) {
    const patternParts = pattern.split('/');
    if (patternParts.length !== pathParts.length) continue;
    let match = true;
    for (let i = 0; i < patternParts.length; i++) {
      if (patternParts[i].startsWith(':')) continue;
      if (patternParts[i] !== pathParts[i]) { match = false; break; }
    }
    if (match) return pattern;
  }
  return null;
}

async function handleRoute() {
  const hash = window.location.hash.slice(1) || '/';
  const routePattern = findMatchingRoute(hash);

  if (currentCleanup) {
    currentCleanup();
    currentCleanup = null;
  }

  if (routePattern && routes.has(routePattern)) {
    const handler = routes.get(routePattern);
    currentCleanup = await handler();
  }

  window.scrollTo(0, 0);
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}

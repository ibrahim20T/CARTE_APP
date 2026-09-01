import { ScreenType } from '../types';

/**
 * Returns the canonical public profile URL for a card slug.
 * Dynamically uses window.location.origin in browser, or relative fallback.
 */
export function getPublicProfileUrl(slug: string): string {
  const cleanSlug = (slug || '').trim().toLowerCase();
  if (typeof window !== 'undefined' && window.location) {
    try {
      const origin =
        window.location.origin && window.location.origin !== 'null'
          ? window.location.origin
          : `${window.location.protocol}//${window.location.host}`;
      if (origin && origin !== '://' && !origin.startsWith('null')) {
        return `${origin}/u/${cleanSlug}`;
      }
    } catch {
      // fallback
    }
  }
  return `/u/${cleanSlug}`;
}

export interface RouteState {
  screen: ScreenType;
  slug?: string;
}

/**
 * Parses the current window.location (pathname, search params, and hash)
 * to extract the target screen and any dynamic slug parameter (e.g. /u/[slug]).
 */
export function parseRoute(
  pathname: string = typeof window !== 'undefined' ? window.location.pathname : '/',
  search: string = typeof window !== 'undefined' ? window.location.search : '',
  hash: string = typeof window !== 'undefined' ? window.location.hash : ''
): RouteState {
  // 1. Check pathname for /u/:slug pattern (case-insensitive)
  // Supports /u/ibra, /u/alex-rivers, /u/ibra/, etc.
  const pathMatch = pathname.match(/^\/u\/([^/?#]+)\/?$/i);
  if (pathMatch && pathMatch[1]) {
    const rawSlug = decodeURIComponent(pathMatch[1]).trim().toLowerCase();
    return {
      screen: 'public_profile',
      slug: rawSlug,
    };
  }

  // 2. Check hash route: #/u/:slug or #u/:slug
  const hashMatch = hash.match(/^#\/?u\/([^/?#]+)\/?$/i);
  if (hashMatch && hashMatch[1]) {
    const rawSlug = decodeURIComponent(hashMatch[1]).trim().toLowerCase();
    return {
      screen: 'public_profile',
      slug: rawSlug,
    };
  }

  // 3. Check query parameters: ?u=ibra or ?slug=ibra
  if (search) {
    const params = new URLSearchParams(search);
    const querySlug = params.get('u') || params.get('slug');
    if (querySlug) {
      return {
        screen: 'public_profile',
        slug: decodeURIComponent(querySlug).trim().toLowerCase(),
      };
    }

    const queryScreen = params.get('screen') as ScreenType | null;
    if (queryScreen && ['landing', 'pricing', 'auth', 'dashboard', 'admin', 'public_profile'].includes(queryScreen)) {
      return {
        screen: queryScreen,
        slug: params.get('slug') ? decodeURIComponent(params.get('slug')!).trim().toLowerCase() : undefined,
      };
    }
  }

  // 4. Check if pathname starts with /u/ but had nested paths
  if (pathname.toLowerCase().startsWith('/u/')) {
    const parts = pathname.substring(3).split('/')[0].split('?')[0].split('#')[0];
    if (parts) {
      return {
        screen: 'public_profile',
        slug: decodeURIComponent(parts).trim().toLowerCase(),
      };
    }
  }

  // 5. Standard static pathnames
  const cleanPath = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  
  if (cleanPath === '/pricing' || cleanPath === '/tarifs' || cleanPath === '/tarification' || hash === '#pricing' || hash === '#/pricing') {
    return { screen: 'pricing' };
  }
  if (cleanPath === '/auth' || cleanPath === '/login' || cleanPath === '/connexion' || cleanPath === '/register' || hash === '#auth' || hash === '#/auth') {
    return { screen: 'auth' };
  }
  if (cleanPath === '/dashboard' || cleanPath === '/mon-espace' || hash === '#dashboard' || hash === '#/dashboard') {
    return { screen: 'dashboard' };
  }
  if (cleanPath === '/admin' || hash === '#admin' || hash === '#/admin') {
    return { screen: 'admin' };
  }
  if (cleanPath === '/landing' || hash === '#landing' || hash === '#/landing') {
    return { screen: 'landing' };
  }

  // Default root path: landing
  return { screen: 'landing' };
}

/**
 * Generates the clean URL path corresponding to a given screen and optional slug.
 */
export function getRoutePath(screen: ScreenType, slug?: string): string {
  switch (screen) {
    case 'public_profile':
      return slug ? `/u/${slug}` : '/u/alex-rivers';
    case 'pricing':
      return '/pricing';
    case 'auth':
      return '/auth';
    case 'dashboard':
      return '/dashboard';
    case 'admin':
      return '/admin';
    case 'landing':
    default:
      return '/';
  }
}

/**
 * Updates the browser URL using history.pushState / history.replaceState
 * without triggering a full page reload.
 */
export function syncBrowserUrl(screen: ScreenType, slug?: string, replace = false) {
  if (typeof window === 'undefined') return;

  const targetPath = getRoutePath(screen, slug);
  const currentPath = window.location.pathname + window.location.search;

  if (currentPath !== targetPath) {
    if (replace) {
      window.history.replaceState({ screen, slug }, '', targetPath);
    } else {
      window.history.pushState({ screen, slug }, '', targetPath);
    }
  }
}

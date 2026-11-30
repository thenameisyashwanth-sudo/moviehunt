const rawApiKey = import.meta.env.VITE_TMDB_API_KEY || '';
export const TMDB_API_KEY = rawApiKey.trim().replace(/^['"]|['"]$/g, '');
export const TMDB_BASE_URL = '/tmdb-api';
export const TMDB_IMAGE_BASE = '/tmdb-img/t/p/original';
export const TMDB_POSTER_CARD = '/tmdb-img/t/p/w500';

/**
 * Builds a TMDB API URL routed through the same-origin proxy with optional query parameters.
 */
export function buildTmdbUrl(apiPath, params = {}) {
  const searchParams = new URLSearchParams({ api_key: TMDB_API_KEY });

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value));
    }
  }

  return `${TMDB_BASE_URL}${apiPath}?${searchParams.toString()}`;
}

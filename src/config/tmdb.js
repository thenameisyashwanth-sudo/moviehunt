export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || '';
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/original';

/**
 * Builds a full TMDB API URL for a given endpoint path and optional query parameters.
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

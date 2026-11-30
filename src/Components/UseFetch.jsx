import { useEffect, useState } from 'react';
import { TMDB_API_KEY, buildTmdbUrl } from '../config/tmdb';

/**
 * Fetches a list of movies from a TMDB endpoint with loading and error state.
 */
export const UseFetch = (apiPath, queryTerm = '') => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const trimmedQuery = typeof queryTerm === 'string' ? queryTerm.trim() : '';
  const isSearchEndpoint = apiPath === '/search/movie';
  const shouldSkip = !apiPath || (isSearchEndpoint && !trimmedQuery);

  useEffect(() => {
    if (shouldSkip) {
      setData([]);
      setLoading(false);
      setError(null);
      return;
    }

    if (!TMDB_API_KEY) {
      setData([]);
      setLoading(false);
      setError('TMDB API key is missing. Add VITE_TMDB_API_KEY to your .env file.');
      return;
    }

    const controller = new AbortController();
    const url = buildTmdbUrl(apiPath, isSearchEndpoint ? { query: trimmedQuery } : {});

    async function fetchMovies() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`TMDB request failed (${response.status})`);
        }
        const result = await response.json();
        setData(Array.isArray(result.results) ? result.results : []);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setData([]);
          setError(err.message || 'Failed to load movies.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMovies();

    return () => controller.abort();
  }, [apiPath, trimmedQuery, isSearchEndpoint, shouldSkip]);

  return { data, loading, error };
};

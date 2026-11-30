import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { UseFetch } from '../Components/UseFetch';
import { Card } from '../Components/Card.jsx';

export const SearchPage = ({ apiPath }) => {
  const [searchParams] = useSearchParams();
  const queryTerm = (searchParams.get('q') || '').trim();
  const { data: movies, loading, error } = UseFetch(apiPath, queryTerm);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = queryTerm
      ? `Search results for "${queryTerm}" | MovieHunt`
      : 'Search | MovieHunt';
  }, [queryTerm]);

  return (
    <div className='container py-4'>
      {!queryTerm ? (
        <div className='mh-glass-panel p-5 text-center mx-auto my-4' style={{ maxWidth: '560px' }}>
          <span className='mh-section-eyebrow'>Search</span>
          <h3 className='mh-section-title mb-3'>Find Your Next Watch</h3>
          <p className='mb-4' style={{ color: 'var(--mh-text-secondary)' }}>
            Enter a movie title in the search bar above to explore matching films.
          </p>
          <button
            className='btn mh-btn-primary'
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>
        </div>
      ) : (
        <>
          <div className='mh-section-header mt-2'>
            <span className='mh-section-eyebrow'>Search Results</span>
            <h2 className='mh-section-title'>
              {loading ? (
                <>Searching for &ldquo;<span className='mh-section-title-accent'>{queryTerm}</span>&rdquo;</>
              ) : error ? (
                <span className='text-danger'>Unable to search right now</span>
              ) : movies.length > 0 ? (
                <>Results for &ldquo;<span className='mh-section-title-accent'>{queryTerm}</span>&rdquo;</>
              ) : (
                <>No matches for &ldquo;<span className='mh-section-title-accent'>{queryTerm}</span>&rdquo;</>
              )}
            </h2>
            <div className='mh-section-divider'></div>
            {!loading && !error && (
              <p className='mh-section-subtitle'>
                {movies.length > 0
                  ? `Found ${movies.length} ${movies.length === 1 ? 'title' : 'titles'}`
                  : 'Try checking the spelling or searching with another keyword.'}
              </p>
            )}
          </div>

          {loading && (
            <div className='text-center py-5 text-light'>
              <div className='spinner-border text-info' role='status'>
                <span className='sr-only'>Loading...</span>
              </div>
            </div>
          )}

          {!loading && error && (
            <div className='alert alert-danger text-center mx-auto' style={{ maxWidth: '600px' }} role='alert'>
              {error}
            </div>
          )}

          {!loading && !error && movies.length === 0 && (
            <div className='text-center my-4'>
              <button
                className='btn mh-btn-secondary mr-2'
                onClick={() => navigate(-1)}
              >
                <i className='fas fa-arrow-left mr-2' aria-hidden='true'></i>
                Go Back
              </button>
              <button
                className='btn mh-btn-primary'
                onClick={() => navigate('/')}
              >
                Explore Home
              </button>
            </div>
          )}

          {!loading && !error && movies.length > 0 && (
            <div className='row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4'>
              {movies.map((movie) => (
                <Card key={movie.id} propsmovie={movie} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

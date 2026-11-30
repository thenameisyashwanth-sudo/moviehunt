import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../Components/Card.jsx';
import { UseFetch } from '../Components/UseFetch.jsx';

export const MovieList = ({ title, apiPath }) => {
  const { data: movies, loading, error } = UseFetch(apiPath);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = title === 'Home' ? 'MovieHunt' : `${title} | MovieHunt`;
  }, [title]);

  const headingLabel = title === 'Home' ? 'Now Playing' : title;

  return (
    <div className='py-4'>
      <div className='container'>
        {title === 'Home' && (
          <section className='mh-hero mb-5 text-center'>
            <span className='mh-section-eyebrow mb-2'>Curated Cinema</span>
            <h1 className='mh-hero-title mb-2'>Welcome to MovieHunt</h1>
            <p
              className='mb-4 mx-auto'
              style={{ color: 'var(--mh-text-secondary)', maxWidth: '540px', fontSize: '1rem' }}
            >
              Curating timeless classics, trending hits, and upcoming cinematic masterpieces.
            </p>
            <button
              className='btn mh-hero-cta'
              onClick={() => navigate('/top_rated')}
            >
              Explore Top Rated
            </button>
          </section>
        )}

        <div className='mh-section-header'>
          <span className='mh-section-eyebrow'>Curated Collection</span>
          <h2 className='mh-section-title'>
            <span className='mh-section-title-accent'>{headingLabel}</span>
          </h2>
          <div className='mh-section-divider'></div>
          {!loading && !error && movies.length > 0 && (
            <p className='mh-section-subtitle'>
              Showing {movies.length} {movies.length === 1 ? 'movie' : 'movies'}
            </p>
          )}
        </div>

        {loading && (
          <div className='text-center py-5 text-light'>
            <div className='spinner-border text-info' role='status'>
              <span className='sr-only'>Loading...</span>
            </div>
            <p className='mt-3 mb-0' style={{ color: 'var(--mh-text-secondary)' }}>
              Loading movies...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className='alert alert-danger text-center mx-auto' style={{ maxWidth: '600px' }} role='alert'>
            {error}
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <p className='text-center py-4' style={{ color: 'var(--mh-text-secondary)' }}>
            No movies found.
          </p>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className='row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4'>
            {movies.map((movie) => (
              <Card key={movie.id} propsmovie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

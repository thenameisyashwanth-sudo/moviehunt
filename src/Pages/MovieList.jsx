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

  return (
    <div className='py-4'>
      <div className='container'>
        {title === 'Home' && (
          <div className='p-4 mb-4 rounded shadow-lg text-center bgimage'>
            <h2
              className='h1 font-weight-bold mb-2'
              style={{ color: '#e8e8e8' }}
            >
              Welcome to MovieHunt
            </h2>
            <p
              className='mb-2 font-italic'
              style={{ color: '#cfcfcf', fontSize: '0.95rem' }}
            >
              Curating timeless classics &amp; cinematic masterpieces.
            </p>
            <p
              className='small mb-3'
              style={{
                background: 'linear-gradient(90deg, #b19cd9, #8ec5fc)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: '500'
              }}
            >
              — MovieHunt Chronicles
            </p>
            <button
              className='btn btn-outline-light rounded-pill px-4 py-2 font-weight-bold shadow-sm'
              onClick={() => navigate('/top_rated')}
              style={{ fontSize: '1rem' }}
            >
              🌟 Explore More
            </button>
          </div>
        )}
        <h3
          className='text-center mb-4 mt-3 font-weight-bold head-color'
          style={{ color: '#aad8ff' }}
        >
          ✨ Explore Our {title} Collection ✨
        </h3>

        {loading && (
          <div className='text-center py-5 text-light'>
            <div className='spinner-border text-info' role='status'>
              <span className='sr-only'>Loading...</span>
            </div>
            <p className='mt-2 mb-0'>Loading movies...</p>
          </div>
        )}

        {!loading && error && (
          <div className='alert alert-danger text-center' role='alert'>
            {error}
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <p className='text-center text-light py-4'>No movies found.</p>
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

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
        <div className='text-center py-5 text-light'>
          <h3 className='mb-3'>Enter a movie title in the search bar</h3>
          <button
            className='btn custom-go-back-btn'
            onClick={() => navigate('/')}
          >
            ⬅ Go Home
          </button>
        </div>
      ) : (
        <>
          <h3
            className='text-center mb-4 mt-2 font-weight-bold'
            style={{
              fontSize: '1.5rem',
              lineHeight: '1.4',
              letterSpacing: '0.5px'
            }}
          >
            {loading ? (
              <span className='text-info'>Searching for &quot;{queryTerm}&quot;...</span>
            ) : error ? (
              <span style={{ color: '#ff4e50' }}>Unable to search right now</span>
            ) : movies.length !== 0 ? (
              <>
                <span role='img' aria-label='sparkles'>✨</span>{' '}
                <span
                  style={{
                    background: 'linear-gradient(90deg, #1de9b6, #1dc4e9)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Explore Our &quot;{queryTerm}&quot; Collection
                </span>{' '}
                <span role='img' aria-label='sparkles'>✨</span>
              </>
            ) : (
              <>
                <span role='img' aria-label='sad'>😔</span>{' '}
                <span style={{ color: '#ff4e50' }}>
                  Unfortunately, no results found for &quot;{queryTerm}&quot;
                </span>
              </>
            )}
          </h3>

          {loading && (
            <div className='text-center py-5 text-light'>
              <div className='spinner-border text-info' role='status'>
                <span className='sr-only'>Loading...</span>
              </div>
            </div>
          )}

          {!loading && error && (
            <div className='alert alert-danger text-center' role='alert'>
              {error}
            </div>
          )}

          {!loading && !error && movies.length === 0 && (
            <div className='text-center mb-4'>
              <button
                className='btn custom-go-back-btn'
                onClick={() => navigate(-1)}
              >
                ⬅ Go Back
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

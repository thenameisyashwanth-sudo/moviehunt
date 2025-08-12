import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { UseFetch } from '../Components/UseFetch';
import { Card } from '../Components/Card.jsx';

export const SearchPage = ({ apiPath }) => {
  const [searchParams] = useSearchParams();
  const queryTerm = searchParams.get("q");
  const { data: movies } = UseFetch(apiPath, queryTerm);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Search results for "${queryTerm}"`;
  }, [queryTerm]);

  return (
    <div className="container py-4">
      <h3 
  className="text-center mb-4 mt-2 font-weight-bold animate__animated animate__fadeIn"
  style={{
    fontSize: '1.5rem',
    lineHeight: '1.4',
    letterSpacing: '0.5px'
  }}
>
  {movies.length !== 0
    ? <>
        <span role="img" aria-label="sparkles">✨</span>{' '}
        <span style={{ 
          background: 'linear-gradient(90deg, #1de9b6, #1dc4e9)', 
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent' 
        }}>
          Explore Our "{queryTerm}" Collection
        </span>{' '}
        <span role="img" aria-label="sparkles">✨</span>
      </>
    : <>
        <span role="img" aria-label="sad">😔</span>{' '}
        <span style={{ color: '#ff4e50' }}>
          Unfortunately, no results found for "{queryTerm}"
        </span>
      </>
  }
</h3>

      {movies.length === 0 && (
        <div className="text-center mb-4">
          <button
            className="btn custom-go-back-btn"
            onClick={() => navigate(-1)}
          >
            ⬅ Go Back
          </button>
        </div>
      )}

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {movies.map(movie => (
          <Card key={movie.id} propsmovie={movie}></Card>
        ))}
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TMDB_API_KEY, TMDB_IMAGE_BASE, buildTmdbUrl } from '../config/tmdb';

export const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerMessage, setTrailerMessage] = useState('');

  useEffect(() => {
    setTrailerKey(null);
    setShowTrailer(false);
    setTrailerMessage('');

    if (!TMDB_API_KEY) {
      setMovie(null);
      setLoading(false);
      setError('TMDB API key is missing. Add VITE_TMDB_API_KEY to your .env file.');
      return;
    }

    if (!id || !/^\d+$/.test(id)) {
      setMovie(null);
      setLoading(false);
      setError('Invalid movie ID.');
      return;
    }

    const controller = new AbortController();
    const url = buildTmdbUrl(`/movie/${id}`);

    async function fetchMovie() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Movie not found.'
              : `Failed to load movie details (${response.status}).`
          );
        }
        const result = await response.json();
        setMovie(result);
        document.title = result.title ? `${result.title} | MovieHunt` : 'Movie Details | MovieHunt';
      } catch (err) {
        if (err.name !== 'AbortError') {
          setMovie(null);
          setError(err.message || 'Failed to load movie details.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMovie();

    return () => controller.abort();
  }, [id]);

  const handlePlayTrailer = async () => {
    if (trailerKey) {
      setShowTrailer((prev) => !prev);
      return;
    }

    setTrailerMessage('');
    try {
      const trailerUrl = buildTmdbUrl(`/movie/${id}/videos`);
      const response = await fetch(trailerUrl);
      if (!response.ok) {
        throw new Error(`Unable to fetch trailer (${response.status}).`);
      }
      const result = await response.json();
      const videos = Array.isArray(result.results) ? result.results : [];
      const trailer =
        videos.find((video) => video.type === 'Trailer' && video.site === 'YouTube') ||
        videos.find((video) => video.site === 'YouTube');

      if (trailer?.key) {
        setTrailerKey(trailer.key);
        setShowTrailer(true);
      } else {
        setTrailerMessage('No YouTube trailer is available for this movie.');
      }
    } catch (err) {
      setTrailerMessage(err.message || 'Unable to load trailer.');
    }
  };

  if (loading) {
    return (
      <div className='container py-5 text-center text-light'>
        <div className='spinner-border text-info' role='status'>
          <span className='sr-only'>Loading...</span>
        </div>
        <p className='mt-2 mb-0'>Loading movie details...</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className='container py-5 text-center'>
        <div className='alert alert-danger' role='alert'>
          {error || 'Movie not found.'}
        </div>
        <Link to='/' className='btn btn-outline-light rounded-pill px-4 mt-2'>
          Back to Home
        </Link>
      </div>
    );
  }

  const image = movie.poster_path
    ? `${TMDB_IMAGE_BASE}${movie.poster_path}`
    : '/FileNotFound.jpg';

  const formattedRating =
    typeof movie.vote_average === 'number' && movie.vote_average > 0
      ? `${movie.vote_average.toFixed(1)} / 10`
      : '-';

  return (
    <div className='container py-4'>
      <div className='row'>
        <div className='col-md-4 mb-3'>
          <img
            src={image}
            alt={movie.title}
            className='img-fluid rounded shadow-sm'
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/FileNotFound.jpg';
            }}
          />
        </div>
        <div className='col-md-8'>
          <h3 className='text-info mb-3'>{movie.title}</h3>
          <p className='text-light mb-3'>{movie.overview || 'No overview available.'}</p>

          {Array.isArray(movie.genres) && movie.genres.length > 0 && (
            <div className='mb-3'>
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className='badge text-light mx-2 mb-2 px-3 py-1'
                  style={{
                    fontSize: '0.85rem',
                    borderRadius: '12px',
                    background:
                      genre.name.toLowerCase().includes('action') ? 'linear-gradient(135deg, #ff4e50, #f9d423)' :
                      genre.name.toLowerCase().includes('drama') ? 'linear-gradient(135deg, #636363, #a2ab58)' :
                      genre.name.toLowerCase().includes('comedy') ? 'linear-gradient(135deg, #f7971e, #ffd200)' :
                      genre.name.toLowerCase().includes('horror') ? 'linear-gradient(135deg, #000000, #434343)' :
                      'linear-gradient(135deg, #2193b0, #6dd5ed)'
                  }}
                >
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          <div
            className='p-3 mt-2 rounded shadow'
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#f0f0f0'
            }}
          >
            <table
              className='table table-bordered table-sm mb-0'
              style={{
                color: '#f0f0f0',
                borderColor: 'rgba(255,255,255,0.3)',
                boxShadow: '0 0 10px rgba(255,255,255,0.1)',
                fontSize: '0.95rem'
              }}
            >
              <tbody>
                <tr>
                  <th className='pr-3 py-2'>📅 Release Date:</th>
                  <td className='py-2 px-3'>{movie.release_date || '-'}</td>
                </tr>
                <tr>
                  <th className='pr-3 py-2'>⏱ Runtime:</th>
                  <td className='py-2 px-3'>{movie.runtime ? `${movie.runtime} min` : '-'}</td>
                </tr>
                <tr>
                  <th className='pr-3 py-2'>⭐ Rating:</th>
                  <td className='py-2 px-3'>{formattedRating}</td>
                </tr>
                <tr>
                  <th className='pr-3 py-2'>💰 Budget:</th>
                  <td className='py-2 px-3'>
                    {movie.budget ? `₹ ${(movie.budget * 83).toLocaleString()}` : '-'}
                  </td>
                </tr>
                <tr>
                  <th className='pr-3 py-2'>📈 Revenue:</th>
                  <td className='py-2 px-3'>
                    {movie.revenue ? `₹ ${(movie.revenue * 83).toLocaleString()}` : '-'}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className='mt-4 d-flex flex-column flex-md-row'>
              {movie.imdb_id && (
                <a
                  href={`https://www.imdb.com/title/${movie.imdb_id}`}
                  className='btn btn-danger mb-2 mb-md-0 w-100 w-md-auto rich-btn'
                  target='_blank'
                  rel='noopener noreferrer'
                  style={{
                    padding: '0.4rem 0.9rem',
                    fontSize: '0.9rem',
                    whiteSpace: 'nowrap'
                  }}
                >
                  🎬 View on IMDb
                </a>
              )}
              <button
                className='btn btn-success w-100 w-md-auto ml-md-auto rich-btn'
                onClick={handlePlayTrailer}
                style={{
                  background: 'linear-gradient(135deg, #28a745, #218838)',
                  border: 'none',
                  padding: '0.4rem 0.9rem',
                  fontSize: '0.9rem',
                  whiteSpace: 'nowrap'
                }}
              >
                {showTrailer ? '⏹ Hide Trailer' : '▶ Play Trailer'}
              </button>
            </div>

            {trailerMessage && (
              <p className='text-warning small mt-3 mb-0'>{trailerMessage}</p>
            )}
          </div>
        </div>
      </div>

      {showTrailer && trailerKey && (
        <div className='mt-4 d-flex justify-content-center'>
          <div
            className='shadow rounded overflow-hidden'
            style={{ width: '100%', maxWidth: '800px', aspectRatio: '16/9' }}
          >
            <iframe
              width='100%'
              height='100%'
              src={`https://www.youtube.com/embed/${trailerKey}`}
              title='Trailer'
              frameBorder='0'
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      <style>{`
        .rich-btn {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .rich-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 4px 12px rgba(255,255,255,0.3);
        }
      `}</style>
    </div>
  );
};

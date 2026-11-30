import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { TMDB_API_KEY, TMDB_IMAGE_BASE, buildTmdbUrl } from '../config/tmdb';

export const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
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
        <p className='mt-3 mb-0' style={{ color: 'var(--mh-text-secondary)' }}>
          Loading movie details...
        </p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className='container py-5 text-center'>
        <div className='alert alert-danger mx-auto' style={{ maxWidth: '560px' }} role='alert'>
          {error || 'Movie not found.'}
        </div>
        <Link to='/' className='btn mh-btn-primary mt-2'>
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

  const stats = [
    { label: 'Release Date', value: movie.release_date || '-' },
    { label: 'Runtime', value: movie.runtime ? `${movie.runtime} min` : '-' },
    { label: 'Rating', value: formattedRating },
    { label: 'Votes', value: movie.vote_count ? movie.vote_count.toLocaleString() : '-' },
    { label: 'Budget', value: movie.budget ? `₹ ${(movie.budget * 83).toLocaleString()}` : '-' },
    { label: 'Revenue', value: movie.revenue ? `₹ ${(movie.revenue * 83).toLocaleString()}` : '-' },
  ];

  return (
    <div className='container py-4'>
      <div className='mb-3'>
        <button className='btn mh-btn-secondary' onClick={() => navigate(-1)}>
          <i className='fas fa-arrow-left mr-2' aria-hidden='true'></i>
          Back
        </button>
      </div>

      <div className='mh-glass-panel p-3 p-md-4'>
        <div className='row align-items-start'>
          <div className='col-md-4 mb-4 mb-md-0'>
            <img
              src={image}
              alt={movie.title}
              className='img-fluid rounded shadow-lg w-100'
              style={{ border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '14px' }}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/FileNotFound.jpg';
              }}
            />
          </div>

          <div className='col-md-8'>
            <h1 className='font-weight-bold text-white mb-2' style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)' }}>
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className='font-italic mb-3' style={{ color: 'var(--mh-accent-cyan)', fontSize: '0.98rem' }}>
                &ldquo;{movie.tagline}&rdquo;
              </p>
            )}

            {Array.isArray(movie.genres) && movie.genres.length > 0 && (
              <div className='d-flex flex-wrap mb-3'>
                {movie.genres.map((genre) => (
                  <span key={genre.id} className='mh-genre-pill mr-2 mb-2'>
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <p className='mb-4' style={{ color: 'var(--mh-text-secondary)', lineHeight: 1.7 }}>
              {movie.overview || 'No overview available.'}
            </p>

            <div className='row'>
              {stats.map((item) => (
                <div key={item.label} className='col-6 col-sm-4 mb-3'>
                  <div className='mh-stat-tile h-100'>
                    <div className='mh-stat-label'>{item.label}</div>
                    <div className='mh-stat-value'>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className='mt-3 d-flex flex-wrap align-items-center'>
              <button
                className='btn mh-btn-primary mr-3 mb-2'
                onClick={handlePlayTrailer}
              >
                <i className={`fas ${showTrailer ? 'fa-times' : 'fa-play'} mr-2`} aria-hidden='true'></i>
                {showTrailer ? 'Hide Trailer' : 'Play Trailer'}
              </button>

              {movie.imdb_id && (
                <a
                  href={`https://www.imdb.com/title/${movie.imdb_id}`}
                  className='btn mh-btn-imdb mb-2'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <i className='fas fa-external-link-alt mr-2' aria-hidden='true'></i>
                  View on IMDb
                </a>
              )}
            </div>

            {trailerMessage && (
              <p className='text-warning small mt-2 mb-0'>{trailerMessage}</p>
            )}
          </div>
        </div>
      </div>

      {showTrailer && trailerKey && (
        <div className='mt-4 d-flex justify-content-center'>
          <div
            className='mh-glass-panel overflow-hidden w-100'
            style={{ maxWidth: '860px', aspectRatio: '16/9' }}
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
    </div>
  );
};

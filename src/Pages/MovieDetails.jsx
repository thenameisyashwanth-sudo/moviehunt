import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export const MovieDetails = () => {
  const params = useParams();
  const key = "edacffbb00b450a8b2972167cbdb8827";
  const [movie, setMovie] = useState({});
  const [trailerKey, setTrailerKey] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);
  const url = `https://api.themoviedb.org/3/movie/${params.id}?api_key=${key}`;

  useEffect(() => {
    async function fetchMovies() {
      const response = await fetch(url);
      const result = await response.json();
      setMovie(result);
    }
    fetchMovies();
  }, [url]);

  const image = movie.poster_path
    ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
    : "react.svg";

  const handlePlayTrailer = async () => {
    const trailerUrl = `https://api.themoviedb.org/3/movie/${params.id}/videos?api_key=${key}`;
    const response = await fetch(trailerUrl);
    const result = await response.json();
    const trailer = result.results.find(video => video.type === "Trailer" && video.site === "YouTube");
    if (trailer) {
      setTrailerKey(trailer.key);
      setShowTrailer(true);
    }
  };

  return (
    <div className='container py-4'>
      <div className='row'>
        <div className='col-md-4 mb-3'>
          <img src={image} alt={movie.title} className='img-fluid rounded shadow-sm' />
        </div>
        <div className='col-md-8'>
          <h3 className='text-info mb-3'>{movie.title}</h3>
          <p className='text-light mb-3'>{movie.overview}</p>

          {movie.genres && (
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
                  <td className='py-2 px-3'>{movie.vote_average ? `${movie.vote_average} / 10` : '-'}</td>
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

            <div className="mt-4 d-flex flex-column flex-md-row">
              <a
                href={`https://www.imdb.com/title/${movie.imdb_id}`}
                className="btn btn-danger mb-2 mb-md-0 w-100 w-md-auto rich-btn"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '0.4rem 0.9rem',
                  fontSize: '0.9rem',
                  whiteSpace: 'nowrap'
                }}
              >
                🎬 View on IMDb
              </a>
              <button
                className="btn btn-success w-100 w-md-auto ms-md-auto rich-btn"
                onClick={handlePlayTrailer}
                style={{
                  background: 'linear-gradient(135deg, #28a745, #218838)',
                  border: 'none',
                  padding: '0.4rem 0.9rem',
                  fontSize: '0.9rem',
                  whiteSpace: 'nowrap'
                }}
              >
                ▶ Play Trailer
              </button>
            </div>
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

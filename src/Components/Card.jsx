import React from 'react'
import { Link } from 'react-router-dom'
import { TMDB_POSTER_CARD } from '../config/tmdb'

export const Card = ({ propsmovie }) => {
  const { id, poster_path, title, vote_average, vote_count, overview, release_date } = propsmovie;
  const image = poster_path ? `${TMDB_POSTER_CARD}${poster_path}` : '/FileNotFound.jpg';
  const formattedRating = typeof vote_average === 'number' && vote_average > 0 ? vote_average.toFixed(1) : 'N/A';
  const releaseYear = release_date ? release_date.slice(0, 4) : '';

  return (
    <div className='col mb-4 d-flex'>
      <article className='mh-card d-flex flex-column w-100'>
        <Link to={`/movie/${id}`} className='mh-card-poster-wrap d-block'>
          <img
            src={image}
            alt={title}
            loading='lazy'
            className='mh-card-poster'
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/FileNotFound.jpg';
            }}
          />
          <div className='mh-card-poster-overlay'></div>
          <span className='mh-rating-badge'>
            <i className='fas fa-star' aria-hidden='true'></i>
            <span>{formattedRating}</span>
          </span>
        </Link>

        <div className='p-3 d-flex flex-column flex-grow-1'>
          <div className='d-flex justify-content-between align-items-baseline mb-1'>
            <h6 className='mh-card-title mb-0 mr-2' title={title}>{title}</h6>
            {releaseYear && (
              <small style={{ color: 'var(--mh-text-muted)', flexShrink: 0 }}>{releaseYear}</small>
            )}
          </div>

          <p className='mh-card-overview mb-3'>
            {overview || 'No overview available.'}
          </p>

          <div className='d-flex justify-content-between align-items-center mt-auto pt-2' style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <Link to={`/movie/${id}`} className='mh-card-btn'>
              View Details
            </Link>
            <small style={{ color: 'var(--mh-text-muted)' }}>
              {vote_count ? `${vote_count.toLocaleString()} votes` : 'No votes'}
            </small>
          </div>
        </div>
      </article>
    </div>
  )
}

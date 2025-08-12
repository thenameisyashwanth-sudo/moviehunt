import React from 'react'
import { Link } from 'react-router-dom'

export const Card = ({ propsmovie }) => {
  const { id,poster_path, title, vote_average, vote_count, overview } = propsmovie;
  const image = poster_path ? `https://image.tmdb.org/t/p/original${poster_path}` : "FileNotFound.jpg";

  return (
    <div className='col mb-4'>
      <div
        className='card border-0 h-100 shadow-lg'
        style={{
          background: 'rgba(25, 10, 40, 0.85)',
          border: '1px solid rgba(155, 89, 182, 0.7)',
          color: '#e0e0e0',
          backdropFilter: 'blur(2px)',
          borderRadius: '10px',
          overflow: 'hidden',
          transition: 'transform 0.3s, box-shadow 0.3s'
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.03)';
          e.currentTarget.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.2)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 255, 255, 0.1)';
        }}
      >
        <img
          src={image}
          alt={title}
          className='card-img-top'
          style={{
            width: '100%',
            height: '300px',
            objectFit: 'cover'
          }}
        />
        <div className='card-body p-2 d-flex flex-column'>
          <h6 className='text-info text-center font-weight-bold mb-2'>{title}</h6>
          <p
            className='small mb-2'
            style={{
              color: '#d0d0d0',
              height: '40px',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}
          >
            {overview}
          </p>
          <div className='d-flex justify-content-between align-items-center mt-auto'>
            <Link to={`/${id}`} className='btn btn-sm btn-outline-light rounded-pill px-2 py-0'>Read More</Link>
            <small style={{ color: '#f0f0f0' }} className='font-weight-bold'>
              <i className='fas fa-star mr-1 text-warning'></i> {vote_average}
              <span className='ml-1 small'>| {vote_count} reviews</span>
            </small>
          </div>
        </div>
      </div>
    </div>
  )
}

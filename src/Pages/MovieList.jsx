import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from "../Components/Card.jsx"
import { UseFetch } from '../Components/UseFetch.jsx'

export const MovieList = ({ title, apiPath }) => {
  const { data: movies } = UseFetch(apiPath);
  const navigator = useNavigate();

  return (
    <div className='py-4'>
      <div className='container'>
        {title === "Home" && (
          <div className='p-4 mb-4 rounded shadow-lg text-center bgimage'>
            <h2 
              className='display-5 fw-bold mb-2' 
              style={{ color: '#e8e8e8' }}
            >
              Welcome to MovieHunt
            </h2>
            <p 
              className='mb-2 fst-italic' 
              style={{ color: '#cfcfcf', fontSize: '0.95rem' }}
            >
              Curating timeless classics & cinematic masterpieces.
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
              className='btn btn-outline-light rounded-pill px-4 py-2 fw-semibold shadow-sm'
              onClick={() => navigator("/top_rated")}
              style={{ fontSize: '1rem' }}
            >
              🌟 Explore More
            </button>
          </div>
        )}
        <h3 
          className='text-center mb-4 mt-3 fw-bold head-color'
          style={{ color: '#aad8ff' }}
        >
          ✨ Explore Our {title} Collection ✨
        </h3>
        <div className='row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-4 g-4'>
          {movies.map((movie) => (
            <Card key={movie.id} propsmovie={movie} />
          ))}
        </div>
      </div>
    </div>
  )
}

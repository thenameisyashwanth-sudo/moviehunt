import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export const PageNotFound = () => {
  useEffect(() => {
    document.title = 'Page Not Found | MovieHunt';
  }, []);

  return (
    <div className='container py-5 text-center text-light'>
      <div className='mh-glass-panel p-5 mx-auto my-4' style={{ maxWidth: '540px' }}>
        <span className='mh-section-eyebrow'>Error 404</span>
        <h1 className='display-3 font-weight-bold mh-section-title-accent mb-2'>404</h1>
        <h4 className='text-white mb-3'>Page Not Found</h4>
        <p className='mb-4' style={{ color: 'var(--mh-text-secondary)' }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to='/' className='btn mh-btn-primary'>
          Back to Home
        </Link>
      </div>
    </div>
  );
};

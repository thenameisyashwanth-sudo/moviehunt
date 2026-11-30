import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    body: 'MovieHunt uses The Movie Database (TMDB) API to display public movie information. We do not collect or store personal user data on our servers.',
  },
  terms: {
    title: 'Terms of Use',
    body: 'MovieHunt is provided for informational and browsing purposes only. Movie metadata, posters, and trailers belong to their respective owners and TMDB.',
  },
};

/**
 * Renders informational legal pages linked from the footer.
 */
export const LegalPage = ({ type }) => {
  const page = CONTENT[type] || CONTENT.privacy;

  useEffect(() => {
    document.title = `${page.title} | MovieHunt`;
  }, [page.title]);

  return (
    <div className='container py-5 text-light'>
      <div className='mh-glass-panel p-4 p-md-5 mx-auto' style={{ maxWidth: '720px' }}>
        <span className='mh-section-eyebrow'>Information</span>
        <h2 className='mh-section-title mb-3'>{page.title}</h2>
        <p className='mb-4' style={{ color: 'var(--mh-text-secondary)', lineHeight: 1.7 }}>
          {page.body}
        </p>
        <Link to='/' className='btn mh-btn-primary'>
          Back to Home
        </Link>
      </div>
    </div>
  );
};

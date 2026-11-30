import React from 'react';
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

  return (
    <div className="container py-5 text-light">
      <div
        className="p-4 rounded shadow"
        style={{ background: 'rgba(25, 10, 40, 0.85)', border: '1px solid rgba(155, 89, 182, 0.5)' }}
      >
        <h2 className="text-info mb-3">{page.title}</h2>
        <p className="mb-4">{page.body}</p>
        <Link to="/" className="btn btn-outline-light rounded-pill px-4">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

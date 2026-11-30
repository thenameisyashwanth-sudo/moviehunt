import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export const PageNotFound = () => {
  useEffect(() => {
    document.title = 'Page Not Found | MovieHunt';
  }, []);

  return (
    <div className="container py-5 text-center text-light">
      <div
        className="p-5 rounded shadow-lg mx-auto"
        style={{
          maxWidth: '560px',
          background: 'rgba(25, 10, 40, 0.85)',
          border: '1px solid rgba(155, 89, 182, 0.6)',
        }}
      >
        <h1 className="display-4 font-weight-bold text-info mb-3">404</h1>
        <h4 className="mb-3">Page Not Found</h4>
        <p className="text-muted mb-4">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn btn-outline-light rounded-pill px-4">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

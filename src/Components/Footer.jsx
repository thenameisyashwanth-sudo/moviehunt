import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setMessage('Please enter a valid email address.');
    } else {
      setMessage('Subscribed successfully!');
      setEmail('');
    }
  };

  return (
    <footer className='mh-footer pt-5 pb-4 mt-5'>
      <div className='container'>
        <div className='row text-center text-md-left'>
          <div className='col-md-4 mb-4'>
            <h5 className='font-weight-bold text-white mb-2'>🎬 Yash MovieHunt</h5>
            <p className='small mb-3' style={{ color: 'var(--mh-text-secondary)', lineHeight: 1.6 }}>
              Discover top-rated classics and upcoming blockbusters curated for movie lovers.
            </p>
            <p className='small mb-1'>
              Contact:{' '}
              <a href='mailto:yashwanth.s10a@gmail.com' className='mh-footer-link'>
                yashwanth.s10a@gmail.com
              </a>
            </p>
            <p className='small mb-0' style={{ color: 'var(--mh-text-muted)' }}>
              Phone: +91 6369535372
            </p>
          </div>

          <div className='col-md-3 mb-4'>
            <h6 className='mh-footer-heading'>Quick Links</h6>
            <div className='d-flex flex-column'>
              <Link to='/' className='mh-footer-link mb-2'>Home</Link>
              <Link to='/top_rated' className='mh-footer-link mb-2'>Top Rated</Link>
              <Link to='/popular' className='mh-footer-link mb-2'>Popular</Link>
              <Link to='/upcoming' className='mh-footer-link'>Upcoming</Link>
            </div>
          </div>

          <div className='col-md-5 mb-4'>
            <h6 className='mh-footer-heading'>Stay Updated</h6>
            <p className='small mb-3' style={{ color: 'var(--mh-text-secondary)' }}>
              Get updates on new releases &amp; curated collections.
            </p>
            <form
              className='d-flex flex-column flex-sm-row justify-content-center justify-content-md-start mb-2'
              onSubmit={handleSubscribe}
            >
              <input
                type='email'
                className='form-control mh-search-input mr-sm-2 mb-2 mb-sm-0'
                style={{ paddingLeft: '1rem', maxWidth: '240px' }}
                placeholder='Email address'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type='submit' className='btn mh-btn-primary'>
                Subscribe
              </button>
            </form>
            {message && (
              <div
                className='small mt-2'
                style={{ color: message.includes('valid') ? '#fca5a5' : '#67e8f9' }}
              >
                {message}
              </div>
            )}
            <div className='mt-3 d-flex justify-content-center justify-content-md-start'>
              <a href='https://facebook.com' target='_blank' rel='noopener noreferrer' aria-label='Facebook' className='mh-social-btn mr-2'>
                <i className='fab fa-facebook-f'></i>
              </a>
              <a href='https://twitter.com' target='_blank' rel='noopener noreferrer' aria-label='Twitter' className='mh-social-btn mr-2'>
                <i className='fab fa-twitter'></i>
              </a>
              <a href='https://instagram.com' target='_blank' rel='noopener noreferrer' aria-label='Instagram' className='mh-social-btn mr-2'>
                <i className='fab fa-instagram'></i>
              </a>
              <a href='https://youtube.com' target='_blank' rel='noopener noreferrer' aria-label='YouTube' className='mh-social-btn'>
                <i className='fab fa-youtube'></i>
              </a>
            </div>
          </div>
        </div>

        <hr style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }} />
        <div className='d-flex flex-column flex-md-row justify-content-between align-items-center pt-2'>
          <p className='small mb-2 mb-md-0' style={{ color: 'var(--mh-text-muted)' }}>
            &copy; 2025 Yash Films. All rights reserved.
          </p>
          <div className='small'>
            <Link to='/privacy' className='mh-footer-link mx-2'>Privacy Policy</Link>
            <span style={{ color: 'var(--mh-text-muted)' }}>|</span>
            <Link to='/terms' className='mh-footer-link mx-2'>Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setMessage('❗ Please enter a valid email address.');
    } else {
      setMessage('✅ Subscribed successfully!');
      setEmail('');
    }
  };

  return (
    <footer
      className='bg-dark text-light pt-4 pb-4 mt-4 shadow-lg'
      style={{ borderTop: '2px solid rgba(155, 89, 182, 0.6)' }}
    >
      <div className='container'>
        <div className='row text-center text-md-left'>
          <div className='col-md-4 mb-3'>
            <h5 className='font-weight-bold'>🎬 Yash MovieHunt</h5>
            <p className='small'>Discover top-rated classics and upcoming blockbusters curated for movie lovers.</p>
            <p className='small mb-0'>Contact: <a href='mailto:yashwanth.s10a@gmail.com' className='text-light'>yashwanth.s10a@gmail.com</a></p>
            <p className='small'>Phone: +91 6369535372</p>
          </div>
          <div className='col-md-4 mb-3'>
            <h6 className='border-bottom pb-2'>Quick Links</h6>
            <Link to='/' className='d-block text-light mb-1'>Home</Link>
            <Link to='/top_rated' className='d-block text-light mb-1'>Top Rated</Link>
            <Link to='/popular' className='d-block text-light mb-1'>Popular</Link>
            <Link to='/upcoming' className='d-block text-light mb-1'>Upcoming</Link>
          </div>
          <div className='col-md-4 mb-3'>
            <h6 className='border-bottom pb-2'>Subscribe</h6>
            <p className='small'>Get updates on new releases & exclusive content</p>
            <form
              className='form-inline d-flex justify-content-center justify-content-md-start mb-2'
              onSubmit={handleSubscribe}
            >
              <input
                type='email'
                className='form-control form-control-sm mr-2 mb-2 mb-md-0'
                placeholder='Email address'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ maxWidth: '180px' }}
              />
              <button type='submit' className='btn btn-sm btn-danger'>
                Subscribe
              </button>
            </form>
            {message && <div className='small mt-1'>{message}</div>}
            <div className='mt-2'>
              <a href='https://facebook.com' target='_blank' rel='noopener noreferrer' aria-label='Facebook' className='text-light mx-2'><i className='fab fa-facebook-f fa-lg'></i></a>
              <a href='https://twitter.com' target='_blank' rel='noopener noreferrer' aria-label='Twitter' className='text-light mx-2'><i className='fab fa-twitter fa-lg'></i></a>
              <a href='https://instagram.com' target='_blank' rel='noopener noreferrer' aria-label='Instagram' className='text-light mx-2'><i className='fab fa-instagram fa-lg'></i></a>
              <a href='https://youtube.com' target='_blank' rel='noopener noreferrer' aria-label='YouTube' className='text-light mx-2'><i className='fab fa-youtube fa-lg'></i></a>
            </div>
          </div>
        </div>

        <hr className='bg-secondary' />
        <div className='d-flex flex-column flex-md-row justify-content-between align-items-center mt-3'>
          <p className='small mb-2 mb-md-0 text-muted' style={{ fontSize: '0.85rem' }}>
            &copy; 2025 Yash Films. All rights reserved.
          </p>
          <div className='small'>
            <Link to='/privacy' className='text-muted mx-2 text-decoration-none'>Privacy Policy</Link>
            <span className='text-muted'>|</span>
            <Link to='/terms' className='text-muted mx-2 text-decoration-none'>Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

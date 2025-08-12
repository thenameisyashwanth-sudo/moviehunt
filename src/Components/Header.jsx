import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export const Header = () => {
  const navigator = useNavigate();
  const handleSearch = (e) => {
    e.preventDefault();
    const queryTerm = e.target.search.value;
    e.target.reset();
    return navigator(`/search?q=${queryTerm}`);
  }

  return (
    <div>
      <nav
        className="navbar navbar-expand-md navbar-dark animated-gradient navbar-shadow boder-bottom fixed"
        style={{ minHeight: '70px', paddingTop: '8px', paddingBottom: '8px' }}
      >
        <div className="container-fluid">
          <span
            className="navbar-brand font-weight-bold text-light"
            style={{ fontSize: '1.4rem' }}
          >
            🎬 MovieHunt
          </span>

          <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#Menu"
            aria-controls="Menu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="Menu">
            <ul className="navbar-nav mr-auto mb-2 mb-md-0">
              <li className="nav-item">
                <Link to="/" className="nav-link text-light">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/top_rated" className="nav-link text-light">Top Rated</Link>
              </li>
              <li className="nav-item">
                <Link to="/popular" className="nav-link text-light">Popular</Link>
              </li>
              <li className="nav-item">
                <Link to="/upcoming" className="nav-link text-light">Upcoming</Link>
              </li>
            </ul>

            <form className="ml-auto" style={{ minWidth: '200px' }} onSubmit={handleSearch}>
              <input
                type="search"
                name="search"
                className="form-control form-control-sm rounded-pill custom-search"
                placeholder="🔍 Search for the movie..."
                aria-label="Search"
              />
            </form>
          </div>
        </div>
      </nav>
    </div>
  )
}

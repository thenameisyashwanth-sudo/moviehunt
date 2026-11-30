import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

export const Header = () => {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const queryTerm = e.target.search.value.trim();
    if (!queryTerm) {
      return;
    }
    e.target.reset();
    navigate(`/search?q=${encodeURIComponent(queryTerm)}`);
  };

  return (
    <header className="sticky-top">
      <nav className="navbar navbar-expand-md navbar-dark mh-navbar py-2">
        <div className="container">
          <Link to="/" className="navbar-brand mh-brand">
            <span aria-hidden="true">🎬</span>
            <span className="mh-brand-text">MovieHunt</span>
          </Link>

          <button
            className="navbar-toggler border-0"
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
            <ul className="navbar-nav mr-auto my-2 my-md-0">
              <li className="nav-item mx-md-1">
                <NavLink to="/" end className="nav-link">Home</NavLink>
              </li>
              <li className="nav-item mx-md-1">
                <NavLink to="/top_rated" className="nav-link">Top Rated</NavLink>
              </li>
              <li className="nav-item mx-md-1">
                <NavLink to="/popular" className="nav-link">Popular</NavLink>
              </li>
              <li className="nav-item mx-md-1">
                <NavLink to="/upcoming" className="nav-link">Upcoming</NavLink>
              </li>
            </ul>

            <form className="mh-search-wrap ml-md-3" onSubmit={handleSearch}>
              <i className="fas fa-search mh-search-icon" aria-hidden="true"></i>
              <input
                type="search"
                name="search"
                className="form-control mh-search-input"
                placeholder="Search movies..."
                aria-label="Search movies"
              />
            </form>
          </div>
        </div>
      </nav>
    </header>
  )
}

import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { MovieList } from '../Pages/MovieList'
import { MovieDetails } from '../Pages/MovieDetails'
import { SearchPage } from '../Pages/SearchPage'
import { PageNotFound } from '../Pages/PageNotFound'
import { LegalPage } from '../Pages/LegalPage'

export const AllRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MovieList title="Home" apiPath="/movie/now_playing" />} />
        <Route path="/top_rated" element={<MovieList title="Top Rated" apiPath="/movie/top_rated" />} />
        <Route path="/popular" element={<MovieList title="Popular" apiPath="/movie/popular" />} />
        <Route path="/upcoming" element={<MovieList title="Upcoming" apiPath="/movie/upcoming" />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/search" element={<SearchPage apiPath="/search/movie" />} />
        <Route path="/privacy" element={<LegalPage type="privacy" />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  )
}

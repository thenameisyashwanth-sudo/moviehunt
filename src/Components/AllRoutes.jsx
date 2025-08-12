import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { MovieList } from '../Pages/MovieList'
import { MovieDetails } from '../Pages/MovieDetails'
import { SearchPage } from '../Pages/SearchPage'
import { PageNotFound } from '../Pages/PageNotFound'

export const AllRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MovieList title="Home" apiPath="/movie/now_playing"></MovieList>}></Route>
        <Route path="/top_rated" element={<MovieList title="Top Rated" apiPath="/movie/top_rated"></MovieList>}></Route>
        <Route path="/popular" element={<MovieList title="Popular" apiPath="/movie/popular"></MovieList>}></Route>
        <Route path="/upcoming" element={<MovieList title="Upcoming" apiPath="/movie/upcoming"></MovieList>}></Route>
        <Route path="/:id" element={<MovieDetails></MovieDetails>}></Route>
        <Route path="/search" element={<SearchPage apiPath="/search/movie"></SearchPage>}></Route>
        <Route path="*" element={<PageNotFound></PageNotFound>}></Route>
      </Routes>
    </div>
  )
}

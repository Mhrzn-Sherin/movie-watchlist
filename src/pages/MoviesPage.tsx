import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import MovieCard from '../components/MovieCard'
import { useMovieStore } from '../store/movieStore'
import type { MovieStatus } from '../types/movie'
import { useAuthStore } from '../store/authStore'

type StatusFilter = 'all' | MovieStatus

function MoviesPage() {
  const movies = useMovieStore((state) => state.movies)
  const status = useMovieStore((state) => state.status)
  const error = useMovieStore((state) => state.error)
  const fetchMovies = useMovieStore((state) => state.fetchMovies)
  const isAuthenticated = useAuthStore((state) => state.session !== null)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [genreFilter, setGenreFilter] = useState('all')

  const genres = useMemo(
    () => [...new Set(movies.map((m) => m.genre))].sort(),
    [movies],
  )

  const filteredMovies = useMemo(() => {
    const term = search.trim().toLowerCase()
    return movies.filter(
      (m) =>
        (term === '' || m.title.toLowerCase().includes(term)) &&
        (statusFilter === 'all' || m.status === statusFilter) &&
        (genreFilter === 'all' || m.genre === genreFilter),
    )
  }, [movies, search, statusFilter, genreFilter])

  function clearFilters() {
    setSearch('')
    setStatusFilter('all')
    setGenreFilter('all')
  }

  if (status === 'loading' || status === 'idle') {
    return <LoadingSpinner message="Loading movies..." />
  }

  if (status === 'error') {
    return (
      <ErrorMessage
        message={error ?? 'Something went wrong'}
        onRetry={() => void fetchMovies()}
      />
    )
  }

  if (movies.length === 0) {
    return (
      <EmptyState
        title="No movies yet"
        message="Your watchlist is empty."
      />
    )
  }

  return (
    <section>
      <h1>Movies</h1>

     {isAuthenticated && (
  <p>
    <Link to="/movies/new">Add a movie</Link>
  </p>
)}

<p className="notice">
  Note: changes are kept in memory only and reset when you refresh the page.
</p>

      <form className="filters" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="search">Search by title</label>
          <input
            id="search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="status-filter">Status</label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
          >
            <option value="all">All</option>
            <option value="watchlist">Want to watch</option>
            <option value="watched">Watched</option>
          </select>
        </div>
        <div>
          <label htmlFor="genre-filter">Genre</label>
          <select
            id="genre-filter"
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
          >
            <option value="all">All genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>
      </form>

      <p aria-live="polite">
        Showing {filteredMovies.length} of {movies.length} movies
      </p>

      {filteredMovies.length === 0 ? (
        <EmptyState
          title="No matching movies"
          message="Try a different search or filter."
        >
          <button type="button" onClick={clearFilters}>
            Clear filters
          </button>
        </EmptyState>
      ) : (
        <ul className="movie-grid">
          {filteredMovies.map((movie) => (
            <li key={movie.id}>
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default MoviesPage
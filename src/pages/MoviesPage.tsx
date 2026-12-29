import { Link } from 'react-router-dom'
import { useMovieStore } from '../store/movieStore'

function MoviesPage() {
  const movies = useMovieStore((state) => state.movies)
  const status = useMovieStore((state) => state.status)
  const error = useMovieStore((state) => state.error)
  const fetchMovies = useMovieStore((state) => state.fetchMovies)

  if (status === 'loading' || status === 'idle') {
    return <p>Loading movies...</p>
  }

  if (status === 'error') {
    return (
      <div role="alert">
        <p>{error}</p>
        <button type="button" onClick={() => void fetchMovies()}>
          Try again
        </button>
      </div>
    )
  }

  if (movies.length === 0) {
    return <p>No movies yet.</p>
  }

  return (
    <section>
      <h1>Movies</h1>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link to={`/movies/${movie.id}`}>
              {movie.title} ({movie.year})
            </Link>{' '}
            - {movie.status}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MoviesPage
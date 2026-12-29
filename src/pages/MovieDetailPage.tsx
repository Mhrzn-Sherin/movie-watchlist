import { Link, useParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import StatusBadge from '../components/StatusBadge'
import { useMovieStore } from '../store/movieStore'

function MovieDetailPage() {
  const { id } = useParams()
  const movies = useMovieStore((state) => state.movies)
  const status = useMovieStore((state) => state.status)
  const error = useMovieStore((state) => state.error)
  const fetchMovies = useMovieStore((state) => state.fetchMovies)

  if (status === 'loading' || status === 'idle') {
    return <LoadingSpinner message="Loading movie..." />
  }

  if (status === 'error') {
    return (
      <ErrorMessage
        message={error ?? 'Something went wrong'}
        onRetry={() => void fetchMovies()}
      />
    )
  }

  const movie = movies.find((m) => m.id === Number(id))

  if (!movie) {
    return (
      <section>
        <h1>Movie not found</h1>
        <Link to="/movies">Back to movies</Link>
      </section>
    )
  }

  return (
    <section>
      <h1>{movie.title}</h1>
      <p>
        {movie.year} | {movie.genre} | {movie.runtime} min
      </p>
      <p>Directed by {movie.director}</p>
      <p>Rating: {movie.rating} / 10</p>
      <StatusBadge status={movie.status} />
      {movie.notes && <p>Notes: {movie.notes}</p>}
      <p>
        <Link to="/movies">Back to movies</Link>
      </p>
    </section>
  )
}

export default MovieDetailPage
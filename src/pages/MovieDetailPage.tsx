import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button'
import ConfirmDialog from '../components/ConfirmDialog'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import StatusBadge from '../components/StatusBadge'
import { useMovieStore } from '../store/movieStore'
import { useAuthStore } from '../store/authStore'

function MovieDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const movies = useMovieStore((state) => state.movies)
  const status = useMovieStore((state) => state.status)
  const error = useMovieStore((state) => state.error)
  const fetchMovies = useMovieStore((state) => state.fetchMovies)
  const removeMovie = useMovieStore((state) => state.removeMovie)
  const isAuthenticated = useAuthStore((state) => state.session !== null)

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  async function handleDelete(movieId: number) {
    setDeleting(true)
    setDeleteError(null)
    try {
      await removeMovie(movieId)
      navigate('/movies')
    } catch (err) {
      setDeleteError(
        err instanceof Error ? err.message : 'Could not delete the movie.',
      )
    } finally {
      setDeleting(false)
    }
  }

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

      {isAuthenticated && (
  <div className="form-actions">
    <Link to={`/movies/${movie.id}/edit`}>Edit</Link>
    <Button variant="danger" onClick={() => setConfirmOpen(true)}>
      Delete
    </Button>
  </div>
)}

      <p>
        <Link to="/movies">Back to movies</Link>
      </p>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this movie?"
        message={`"${movie.title}" will be removed from your list.`}
        busy={deleting}
        error={deleteError}
        onConfirm={() => void handleDelete(movie.id)}
        onCancel={() => {
          setConfirmOpen(false)
          setDeleteError(null)
        }}
      />
    </section>
  )
}

export default MovieDetailPage
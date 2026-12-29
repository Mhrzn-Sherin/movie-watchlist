import { Link, useNavigate, useParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import MovieForm from '../components/MovieForm'
import { useMovieStore } from '../store/movieStore'
import type { MovieInput } from '../types/movie'
import { movieToFormValues } from '../utils/validation'

function EditMoviePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const movies = useMovieStore((state) => state.movies)
  const status = useMovieStore((state) => state.status)
  const error = useMovieStore((state) => state.error)
  const fetchMovies = useMovieStore((state) => state.fetchMovies)
  const editMovie = useMovieStore((state) => state.editMovie)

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

  async function handleSubmit(input: MovieInput) {
    await editMovie(Number(id), input)
    navigate(`/movies/${id}`)
  }

  return (
    <section>
      <h1>Edit {movie.title}</h1>
      <MovieForm
        key={movie.id}
        initialValues={movieToFormValues(movie)}
        submitLabel="Save changes"
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/movies/${id}`)}
      />
    </section>
  )
}

export default EditMoviePage
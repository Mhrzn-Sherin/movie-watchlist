import { Link, useParams } from 'react-router-dom'
import { useMovieStore } from '../store/movieStore'

function MovieDetailPage() {
  const { id } = useParams()
  const movies = useMovieStore((state) => state.movies)
  const status = useMovieStore((state) => state.status)

  if (status === 'loading' || status === 'idle') {
    return <p>Loading movie...</p>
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
      <p>Status: {movie.status}</p>
      {movie.notes && <p>Notes: {movie.notes}</p>}
      <Link to="/movies">Back to movies</Link>
    </section>
  )
}

export default MovieDetailPage
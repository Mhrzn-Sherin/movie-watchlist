import { Link } from 'react-router-dom'
import type { Movie } from '../types/movie'
import StatusBadge from './StatusBadge'

interface MovieCardProps {
  movie: Movie
  headingLevel?: 2 | 3
}

function MovieCard({ movie, headingLevel = 2 }: MovieCardProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3'

  return (
    <article className="movie-card">
      <Heading>
        <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
      </Heading>
      <p>
        {movie.year} | {movie.genre}
      </p>
      <p>Rating: {movie.rating} / 10</p>
      <StatusBadge status={movie.status} />
    </article>
  )
}

export default MovieCard
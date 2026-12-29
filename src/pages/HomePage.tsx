import { Link } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import { useMovieStore } from '../store/movieStore'

function HomePage() {
  const movies = useMovieStore((state) => state.movies)
  const featured = movies.slice(0, 3)

  return (
    <>
      <section>
        <h1>Movie Watchlist</h1>
        <p>
          Keep track of the movies you want to watch and the ones you have
          seen.
        </p>
        <Link to="/movies">Browse all movies</Link>
      </section>

      {featured.length > 0 && (
        <section aria-labelledby="featured-heading">
          <h2 id="featured-heading">Featured movies</h2>
          <ul className="movie-grid">
            {featured.map((movie) => (
              <li key={movie.id}>
                <MovieCard movie={movie} headingLevel={3} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

export default HomePage
import { useEffect } from 'react'
import { useMovieStore } from './store/movieStore'

function App() {
  const movies = useMovieStore((state) => state.movies)
  const status = useMovieStore((state) => state.status)
  const error = useMovieStore((state) => state.error)
  const fetchMovies = useMovieStore((state) => state.fetchMovies)

  useEffect(() => {
    void fetchMovies()
  }, [fetchMovies])

  if (status === 'loading') return <p>Loading movies...</p>
  if (status === 'error') return <p>Error: {error}</p>

  return (
    <main>
      <h1>Movie Watchlist</h1>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            {movie.title} ({movie.year}) - {movie.status}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
import type { Movie, MovieInput } from '../types/movie'

const DATA_URL = `${import.meta.env.BASE_URL}data/movies.json`

let db: Movie[] = []
let loaded = false

const delay = (ms = 400) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

export async function getMovies(): Promise<Movie[]> {
  await delay()
  if (!loaded) {
    const response = await fetch(DATA_URL)
    if (!response.ok) {
      throw new Error(`Could not load movies (status ${response.status})`)
    }
    const data: unknown = await response.json()
    if (!Array.isArray(data)) {
      throw new Error('Movie data is not in the expected format')
    }
    db = data as Movie[]
    loaded = true
  }
  return [...db]
}

export async function createMovie(input: MovieInput): Promise<Movie> {
  await delay()
  const id = db.reduce((max, m) => Math.max(max, m.id), 0) + 1
  const movie: Movie = { ...input, id }
  db = [...db, movie]
  return movie
}

export async function updateMovie(
  id: number,
  input: MovieInput,
): Promise<Movie> {
  await delay()
  const existing = db.find((m) => m.id === id)
  if (!existing) throw new Error('Movie not found')
  const updated: Movie = { ...input, id }
  db = db.map((m) => (m.id === id ? updated : m))
  return updated
}

export async function deleteMovie(id: number): Promise<void> {
  await delay()
  if (!db.some((m) => m.id === id)) throw new Error('Movie not found')
  db = db.filter((m) => m.id !== id)
}

// Used by tests to start from a clean state
export function resetMovieService(): void {
  db = []
  loaded = false
}
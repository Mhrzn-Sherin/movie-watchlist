export type MovieStatus = 'watchlist' | 'watched'

export interface Movie {
  id: number
  title: string
  year: number
  genre: string
  director: string
  runtime: number
  rating: number
  status: MovieStatus
  notes?: string
}

export type MovieInput = Omit<Movie, 'id'>
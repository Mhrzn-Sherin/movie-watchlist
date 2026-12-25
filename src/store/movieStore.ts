import { create } from 'zustand'
import type { Movie, MovieInput } from '../types/movie'
import * as movieService from '../services/movieService'

type LoadStatus = 'idle' | 'loading' | 'success' | 'error'

interface MovieState {
  movies: Movie[]
  status: LoadStatus
  error: string | null
  fetchMovies: () => Promise<void>
  addMovie: (input: MovieInput) => Promise<Movie>
  editMovie: (id: number, input: MovieInput) => Promise<void>
  removeMovie: (id: number) => Promise<void>
}

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong'
}

export const useMovieStore = create<MovieState>((set) => ({
  movies: [],
  status: 'idle',
  error: null,

  fetchMovies: async () => {
    set({ status: 'loading', error: null })
    try {
      const movies = await movieService.getMovies()
      set({ movies, status: 'success' })
    } catch (error) {
      set({ status: 'error', error: getErrorMessage(error) })
    }
  },

  addMovie: async (input) => {
    const movie = await movieService.createMovie(input)
    set((state) => ({ movies: [...state.movies, movie] }))
    return movie
  },

  editMovie: async (id, input) => {
    const updated = await movieService.updateMovie(id, input)
    set((state) => ({
      movies: state.movies.map((m) => (m.id === id ? updated : m)),
    }))
  },

  removeMovie: async (id) => {
    await movieService.deleteMovie(id)
    set((state) => ({ movies: state.movies.filter((m) => m.id !== id) }))
  },
}))
import type { Movie, MovieInput, MovieStatus } from '../types/movie'

export interface MovieFormValues {
  title: string
  year: string
  genre: string
  director: string
  runtime: string
  rating: string
  status: MovieStatus
  notes: string
}

export type MovieFormErrors = Partial<Record<keyof MovieFormValues, string>>

export const emptyFormValues: MovieFormValues = {
  title: '',
  year: '',
  genre: '',
  director: '',
  runtime: '',
  rating: '',
  status: 'watchlist',
  notes: '',
}

export function validateMovieForm(
  values: MovieFormValues,
  currentYear = new Date().getFullYear(),
): MovieFormErrors {
  const errors: MovieFormErrors = {}

  const title = values.title.trim()
  if (title === '') {
    errors.title = 'Title is required.'
  } else if (title.length < 2) {
    errors.title = 'Title must be at least 2 characters.'
  } else if (title.length > 100) {
    errors.title = 'Title must be 100 characters or fewer.'
  }

  const year = Number(values.year)
  if (values.year.trim() === '') {
    errors.year = 'Year is required.'
  } else if (!Number.isInteger(year) || year < 1888 || year > currentYear + 5) {
    errors.year = `Year must be a whole number between 1888 and ${currentYear + 5}.`
  }

  if (values.genre.trim() === '') {
    errors.genre = 'Genre is required.'
  }

  if (values.director.trim() === '') {
    errors.director = 'Director is required.'
  }

  const runtime = Number(values.runtime)
  if (values.runtime.trim() === '') {
    errors.runtime = 'Runtime is required.'
  } else if (!Number.isInteger(runtime) || runtime < 1 || runtime > 600) {
    errors.runtime = 'Runtime must be a whole number of minutes (1 to 600).'
  }

  const rating = Number(values.rating)
  if (values.rating.trim() === '') {
    errors.rating = 'Rating is required.'
  } else if (Number.isNaN(rating) || rating < 0 || rating > 10) {
    errors.rating = 'Rating must be a number between 0 and 10.'
  }

  if (values.notes.length > 200) {
    errors.notes = 'Notes must be 200 characters or fewer.'
  }

  return errors
}

export function toMovieInput(values: MovieFormValues): MovieInput {
  const notes = values.notes.trim()
  return {
    title: values.title.trim(),
    year: Number(values.year),
    genre: values.genre.trim(),
    director: values.director.trim(),
    runtime: Number(values.runtime),
    rating: Number(values.rating),
    status: values.status,
    ...(notes ? { notes } : {}),
  }
}

export function movieToFormValues(movie: Movie): MovieFormValues {
  return {
    title: movie.title,
    year: String(movie.year),
    genre: movie.genre,
    director: movie.director,
    runtime: String(movie.runtime),
    rating: String(movie.rating),
    status: movie.status,
    notes: movie.notes ?? '',
  }
}

export interface LoginFormValues {
  username: string
  password: string
}

export type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>

export function validateLoginForm(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {}

  const username = values.username.trim()
  if (username === '') {
    errors.username = 'Username is required.'
  } else if (username.length < 3) {
    errors.username = 'Username must be at least 3 characters.'
  }

  if (values.password === '') {
    errors.password = 'Password is required.'
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  return errors
}
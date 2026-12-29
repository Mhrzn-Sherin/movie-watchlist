import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import MovieCard from '../components/MovieCard'
import type { Movie } from '../types/movie'

const movie: Movie = {
  id: 1,
  title: 'Inception',
  year: 2010,
  genre: 'Sci-Fi',
  director: 'Christopher Nolan',
  runtime: 148,
  rating: 8.8,
  status: 'watched',
}

describe('MovieCard', () => {
  it('shows the movie details and links to its page', () => {
    render(
      <MemoryRouter>
        <MovieCard movie={movie} />
      </MemoryRouter>,
    )
    expect(
      screen.getByRole('heading', { name: 'Inception' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Inception' })).toHaveAttribute(
      'href',
      '/movies/1',
    )
    expect(screen.getByText('Watched')).toBeInTheDocument()
  })
})
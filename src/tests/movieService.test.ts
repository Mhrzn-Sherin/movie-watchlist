import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  createMovie,
  deleteMovie,
  getMovies,
  resetMovieService,
} from '../services/movieService'
import type { MovieInput } from '../types/movie'

const sampleMovies = [
  {
    id: 1,
    title: 'Inception',
    year: 2010,
    genre: 'Sci-Fi',
    director: 'Christopher Nolan',
    runtime: 148,
    rating: 8.8,
    status: 'watched',
  },
]

const newMovie: MovieInput = {
  title: 'Coco',
  year: 2017,
  genre: 'Animation',
  director: 'Lee Unkrich',
  runtime: 105,
  rating: 8.4,
  status: 'watched',
}

function stubFetch(ok: boolean, status = 200) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ ok, status, json: async () => sampleMovies }),
  )
}

async function finish<T>(promise: Promise<T>): Promise<T> {
  await vi.advanceTimersByTimeAsync(500)
  return promise
}

describe('movieService', () => {
  beforeEach(() => {
    resetMovieService()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('loads movies from the JSON file', async () => {
    stubFetch(true)
    const movies = await finish(getMovies())
    expect(movies).toEqual(sampleMovies)
  })

  it('throws a clear error when the request fails', async () => {
    stubFetch(false, 404)
    const promise = getMovies()
    const assertion = expect(promise).rejects.toThrow('status 404')
    await vi.advanceTimersByTimeAsync(500)
    await assertion
  })

  it('creates a movie with the next free id', async () => {
    stubFetch(true)
    await finish(getMovies())
    const created = await finish(createMovie(newMovie))
    expect(created.id).toBe(2)
    const all = await finish(getMovies())
    expect(all).toHaveLength(2)
  })

  it('deletes a movie', async () => {
    stubFetch(true)
    await finish(getMovies())
    await finish(deleteMovie(1))
    const all = await finish(getMovies())
    expect(all).toHaveLength(0)
  })
})
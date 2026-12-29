import { describe, expect, it } from 'vitest'
import {
  emptyFormValues,
  toMovieInput,
  validateLoginForm,
  validateMovieForm,
} from '../utils/validation'

const validValues = {
  ...emptyFormValues,
  title: 'Inception',
  year: '2010',
  genre: 'Sci-Fi',
  director: 'Christopher Nolan',
  runtime: '148',
  rating: '8.8',
}

describe('validateMovieForm', () => {
  it('returns no errors for valid values', () => {
    expect(validateMovieForm(validValues)).toEqual({})
  })

  it('requires a title', () => {
    const errors = validateMovieForm({ ...validValues, title: '  ' })
    expect(errors.title).toBe('Title is required.')
  })

  it('rejects a year before 1888', () => {
    const errors = validateMovieForm({ ...validValues, year: '1500' })
    expect(errors.year).toBeDefined()
  })

  it('rejects a rating above 10', () => {
    const errors = validateMovieForm({ ...validValues, rating: '11' })
    expect(errors.rating).toBe('Rating must be a number between 0 and 10.')
  })

  it('rejects a runtime that is not a whole number', () => {
    const errors = validateMovieForm({ ...validValues, runtime: '90.5' })
    expect(errors.runtime).toBeDefined()
  })
})

describe('toMovieInput', () => {
  it('converts text values to numbers and leaves out empty notes', () => {
    const input = toMovieInput({ ...validValues, notes: '   ' })
    expect(input.year).toBe(2010)
    expect(input.rating).toBe(8.8)
    expect(input).not.toHaveProperty('notes')
  })
})

describe('validateLoginForm', () => {
  it('accepts a valid username and password', () => {
    expect(
      validateLoginForm({ username: 'demo', password: 'demo1234' }),
    ).toEqual({})
  })

  it('rejects a short password', () => {
    const errors = validateLoginForm({ username: 'demo', password: '123' })
    expect(errors.password).toBe('Password must be at least 6 characters.')
  })
})
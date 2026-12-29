import { useState } from 'react'
import type { FormEvent } from 'react'
import type { MovieInput, MovieStatus } from '../types/movie'
import {
  toMovieInput,
  validateMovieForm,
  type MovieFormValues,
} from '../utils/validation'
import Button from './Button'
import ErrorMessage from './ErrorMessage'
import FormField from './FormField'

interface MovieFormProps {
  initialValues: MovieFormValues
  submitLabel: string
  onSubmit: (input: MovieInput) => Promise<void>
  onCancel: () => void
}

type Touched = Partial<Record<keyof MovieFormValues, boolean>>

function MovieForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: MovieFormProps) {
  const [values, setValues] = useState<MovieFormValues>(initialValues)
  const [touched, setTouched] = useState<Touched>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const errors = validateMovieForm(values)
  const hasErrors = Object.keys(errors).length > 0

  function update<K extends keyof MovieFormValues>(
    field: K,
    value: MovieFormValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function touch(field: keyof MovieFormValues) {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  function errorFor(field: keyof MovieFormValues) {
    return touched[field] ? errors[field] : undefined
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (hasErrors) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit(toMovieInput(values))
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Could not save the movie.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField
        id="title"
        label="Title"
        value={values.title}
        onChange={(v) => update('title', v)}
        onBlur={() => touch('title')}
        error={errorFor('title')}
        required
      />
      <FormField
        id="year"
        label="Year"
        type="number"
        value={values.year}
        onChange={(v) => update('year', v)}
        onBlur={() => touch('year')}
        error={errorFor('year')}
        required
      />
      <FormField
        id="genre"
        label="Genre"
        value={values.genre}
        onChange={(v) => update('genre', v)}
        onBlur={() => touch('genre')}
        error={errorFor('genre')}
        required
      />
      <FormField
        id="director"
        label="Director"
        value={values.director}
        onChange={(v) => update('director', v)}
        onBlur={() => touch('director')}
        error={errorFor('director')}
        required
      />
      <FormField
        id="runtime"
        label="Runtime (minutes)"
        type="number"
        value={values.runtime}
        onChange={(v) => update('runtime', v)}
        onBlur={() => touch('runtime')}
        error={errorFor('runtime')}
        required
      />
      <FormField
        id="rating"
        label="Rating (0 to 10)"
        type="number"
        step="0.1"
        value={values.rating}
        onChange={(v) => update('rating', v)}
        onBlur={() => touch('rating')}
        error={errorFor('rating')}
        required
      />

      <div className="form-field">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={values.status}
          onChange={(e) => update('status', e.target.value as MovieStatus)}
        >
          <option value="watchlist">Want to watch</option>
          <option value="watched">Watched</option>
        </select>
      </div>

      <FormField
        id="notes"
        label="Notes (optional)"
        value={values.notes}
        onChange={(v) => update('notes', v)}
        onBlur={() => touch('notes')}
        error={errorFor('notes')}
        multiline
      />

      {submitError && <ErrorMessage message={submitError} />}

      {hasErrors && (
        <p className="form-hint">
          Fill in all required fields (*) correctly to enable the save button.
        </p>
      )}

      <div className="form-actions">
        <Button type="submit" disabled={hasErrors || submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}

export default MovieForm
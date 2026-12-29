import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import MovieForm from '../components/MovieForm'
import { emptyFormValues } from '../utils/validation'

const validValues = {
  ...emptyFormValues,
  title: 'Inception',
  year: '2010',
  genre: 'Sci-Fi',
  director: 'Christopher Nolan',
  runtime: '148',
  rating: '8.8',
}

function renderForm(initialValues = emptyFormValues) {
  render(
    <MovieForm
      initialValues={initialValues}
      submitLabel="Add movie"
      onSubmit={vi.fn()}
      onCancel={vi.fn()}
    />,
  )
}

describe('MovieForm', () => {
  it('disables the submit button while the form is invalid', () => {
    renderForm()
    expect(screen.getByRole('button', { name: 'Add movie' })).toBeDisabled()
  })

  it('shows a field error after leaving an empty required field', async () => {
    renderForm()
    await userEvent.click(screen.getByLabelText(/^title/i))
    await userEvent.tab()
    expect(screen.getByText('Title is required.')).toBeInTheDocument()
  })

  it('enables the submit button when every field is valid', () => {
    renderForm(validValues)
    expect(screen.getByRole('button', { name: 'Add movie' })).toBeEnabled()
  })
})
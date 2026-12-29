import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import FormField from '../components/FormField'

describe('FormField', () => {
  it('links the error message to the input for screen readers', () => {
    render(
      <FormField
        id="title"
        label="Title"
        value=""
        onChange={vi.fn()}
        error="Title is required."
      />,
    )
    const input = screen.getByLabelText('Title')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Title is required.')
  })

  it('reports typed text through onChange', async () => {
    const onChange = vi.fn()
    render(<FormField id="title" label="Title" value="" onChange={onChange} />)
    await userEvent.type(screen.getByLabelText('Title'), 'a')
    expect(onChange).toHaveBeenCalledWith('a')
  })
})
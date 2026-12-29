interface FormFieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  error?: string
  type?: 'text' | 'number' | 'password'
  step?: string
  multiline?: boolean
  required?: boolean
}

function FormField({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  type = 'text',
  step,
  multiline = false,
  required = false,
}: FormFieldProps) {
  const errorId = `${id}-error`
  const ariaProps = {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          required={required}
          rows={4}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          {...ariaProps}
        />
      ) : (
        <input
          id={id}
          type={type}
          step={step}
          value={value}
          required={required}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          {...ariaProps}
        />
      )}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
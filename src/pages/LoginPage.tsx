import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import Button from '../components/Button'
import ErrorMessage from '../components/ErrorMessage'
import FormField from '../components/FormField'
import { DEMO_CREDENTIALS } from '../services/authService'
import { useAuthStore } from '../store/authStore'
import { validateLoginForm, type LoginFormValues } from '../utils/validation'

interface LocationState {
  from?: { pathname: string }
}

type Touched = Partial<Record<keyof LoginFormValues, boolean>>

function LoginPage() {
  const location = useLocation()
  const login = useAuthStore((state) => state.login)
  const isAuthenticated = useAuthStore((state) => state.session !== null)

  const [values, setValues] = useState<LoginFormValues>({
    username: '',
    password: '',
  })
  const [touched, setTouched] = useState<Touched>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const errors = validateLoginForm(values)
  const hasErrors = Object.keys(errors).length > 0
  const from =
    (location.state as LocationState | null)?.from?.pathname ?? '/movies'

  if (isAuthenticated) {
    return <Navigate to={from} replace />
  }

  function touch(field: keyof LoginFormValues) {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (hasErrors) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      await login(values.username.trim(), values.password)
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Could not log in.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section>
      <h1>Login</h1>
      <p>
        Demo login (simulated, no real account): username{' '}
        <code>{DEMO_CREDENTIALS.username}</code>, password{' '}
        <code>{DEMO_CREDENTIALS.password}</code>
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="username"
          label="Username"
          value={values.username}
          onChange={(v) => setValues((c) => ({ ...c, username: v }))}
          onBlur={() => touch('username')}
          error={touched.username ? errors.username : undefined}
          required
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          value={values.password}
          onChange={(v) => setValues((c) => ({ ...c, password: v }))}
          onBlur={() => touch('password')}
          error={touched.password ? errors.password : undefined}
          required
        />

        {submitError && <ErrorMessage message={submitError} />}

        <Button type="submit" disabled={hasErrors || submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </Button>
      </form>
    </section>
  )
}

export default LoginPage
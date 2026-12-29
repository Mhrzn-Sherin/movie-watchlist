import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useAuthStore } from '../store/authStore'

describe('authStore', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    sessionStorage.clear()
    useAuthStore.setState({ session: null })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('stores a session after a successful login', async () => {
    const promise = useAuthStore.getState().login('demo', 'demo1234')
    await vi.advanceTimersByTimeAsync(600)
    await promise
    const { session } = useAuthStore.getState()
    expect(session?.username).toBe('demo')
    expect(session?.token).toMatch(/^fake-jwt-/)
  })

  it('rejects wrong credentials and stays logged out', async () => {
    const promise = useAuthStore.getState().login('demo', 'wrongpass')
    const assertion = expect(promise).rejects.toThrow(
      'Invalid username or password.',
    )
    await vi.advanceTimersByTimeAsync(600)
    await assertion
    expect(useAuthStore.getState().session).toBeNull()
  })

  it('clears the session on logout', () => {
    useAuthStore.setState({
      session: { token: 't', username: 'demo', expiresAt: Date.now() + 1000 },
    })
    useAuthStore.getState().logout()
    expect(useAuthStore.getState().session).toBeNull()
  })
})
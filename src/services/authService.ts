import type { AuthSession } from '../types/auth'

// Demo credentials only. This is a simulation: there is no real server.
export const DEMO_CREDENTIALS = {
  username: 'demo',
  password: 'demo1234',
}

const SESSION_DURATION_MS = 30 * 60 * 1000

const delay = (ms = 500) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms))

export async function login(
  username: string,
  password: string,
): Promise<AuthSession> {
  await delay()
  if (
    username !== DEMO_CREDENTIALS.username ||
    password !== DEMO_CREDENTIALS.password
  ) {
    throw new Error('Invalid username or password.')
  }
  return {
    token: `fake-jwt-${crypto.randomUUID()}`,
    username,
    expiresAt: Date.now() + SESSION_DURATION_MS,
  }
}
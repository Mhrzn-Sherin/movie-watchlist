import { create } from 'zustand'
import * as authService from '../services/authService'
import type { AuthSession } from '../types/auth'

const STORAGE_KEY = 'movie-watchlist-session'

function loadSession(): AuthSession | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const session = JSON.parse(raw) as AuthSession
    if (session.expiresAt <= Date.now()) {
      sessionStorage.removeItem(STORAGE_KEY)
      return null
    }
    return session
  } catch {
    return null
  }
}

function saveSession(session: AuthSession | null) {
  try {
    if (session) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    } else {
      sessionStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // Storage can be unavailable (for example in private browsing). Ignore it.
  }
}

interface AuthState {
  session: AuthSession | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  session: loadSession(),

  login: async (username, password) => {
    const session = await authService.login(username, password)
    saveSession(session)
    set({ session })
  },

  logout: () => {
    saveSession(null)
    set({ session: null })
  },
}))
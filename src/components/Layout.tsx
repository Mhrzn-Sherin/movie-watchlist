import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import Button from './Button'
import ConfirmDialog from './ConfirmDialog'

function skipToContent() {
  document.getElementById('main-content')?.focus()
}

function Layout() {
  const navigate = useNavigate()
  const session = useAuthStore((state) => state.session)
  const logout = useAuthStore((state) => state.logout)
  const [confirmOpen, setConfirmOpen] = useState(false)

  function handleLogout() {
    logout()
    setConfirmOpen(false)
    navigate('/login')
  }

  return (
    <>
      <button type="button" className="skip-link" onClick={skipToContent}>
        Skip to main content
      </button>
      <header>
        <nav aria-label="Main navigation">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/movies">Movies</NavLink>
          {session ? (
            <>
              <span>Signed in as {session.username}</span>
              <Button variant="secondary" onClick={() => setConfirmOpen(true)}>
                Log out
              </Button>
            </>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </nav>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <footer>
        <p>Movie Watchlist - coursework project</p>
      </footer>

      <ConfirmDialog
        open={confirmOpen}
        title="Log out?"
        message="You will need to log in again to add, edit or delete movies."
        confirmLabel="Log out"
        onConfirm={handleLogout}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  )
}

export default Layout
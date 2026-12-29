import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
      <header>
        <nav aria-label="Main navigation">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/movies">Movies</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
      </header>
      <main id="main-content">
        <Outlet />
      </main>
      <footer>
        <p>Movie Watchlist - coursework project</p>
      </footer>
    </>
  )
}

export default Layout
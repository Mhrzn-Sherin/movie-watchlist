import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>Sorry, we could not find that page.</p>
      <Link to="/">Go to the home page</Link>
    </section>
  )
}

export default NotFoundPage
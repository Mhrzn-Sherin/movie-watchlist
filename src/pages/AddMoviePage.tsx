import { useNavigate } from 'react-router-dom'
import MovieForm from '../components/MovieForm'
import { useMovieStore } from '../store/movieStore'
import type { MovieInput } from '../types/movie'
import { emptyFormValues } from '../utils/validation'

function AddMoviePage() {
  const navigate = useNavigate()
  const addMovie = useMovieStore((state) => state.addMovie)

  async function handleSubmit(input: MovieInput) {
    await addMovie(input)
    navigate('/movies')
  }

  return (
    <section>
      <h1>Add a movie</h1>
      <MovieForm
        initialValues={emptyFormValues}
        submitLabel="Add movie"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/movies')}
      />
    </section>
  )
}

export default AddMoviePage
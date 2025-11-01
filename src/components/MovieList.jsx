import Movie from './Movie'
function MovieList({ movies, onSelectedId }) {
  return (
    <ul className="list">
      {movies?.map((movie) => (
        <Movie movie={movie} key={movie.imdbID} onSelectedId={onSelectedId} />
      ))}
    </ul>
  )
}
export default MovieList

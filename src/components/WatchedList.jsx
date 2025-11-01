import WatchedMovie from './WatchedMovie'
function WatchedList({ watched, onDeleteWatched }) {
  console.log(watched)
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovie
          movie={movie}
          onDeleteWatched={onDeleteWatched}
          key={movie.imdbID}
        />
      ))}
    </ul>
  )
}
export default WatchedList

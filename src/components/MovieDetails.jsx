import { useEffect, useState, useRef } from 'react'
import { useKey } from '../useKey'
import StarRating from './StarRating'
import Loader from './Loader'
const KEY = '73fb228d'
function MovieDetails({ selectedId, onCloseMovie, onWatched, watched }) {
  const [movie, setMovie] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [userRating, setUserRating] = useState('')
  const CounterRef = useRef(0)
  useEffect(
    function () {
      if (userRating) CounterRef.current = CounterRef.current + 1
    },
    [userRating],
  )
  const isWatched = watched.map((movie) => movie.imdbID).includes(selectedId)
  const watchedUserRating = watched.find((movie) => movie.imdbID === selectedId)
    ?.userRating
  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie
  function handleAdd() {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      year,
      poster,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split('').at(0)),
      userRating,
      countRatingDecisions: CounterRef.current,
    }
    onWatched(newWatchedMovie)
    onCloseMovie()
  }
  useKey('Escape', onCloseMovie)
  // useEffect(
  //   function () {
  //     function callback(e) {
  //       if (e.code === 'Escape') {
  //         onCloseMovie()
  //       }
  //     }
  //     document.addEventListener('keydown', callback)
  //     return function () {
  //       document.removeEventListener('keydown', callback)
  //     }
  //   },
  //   [onCloseMovie],
  // )
  useEffect(
    function () {
      setIsLoading(true)
      async function getMovieDetails() {
        const res = await fetch(`http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}
`)
        const data = await res.json()
        setMovie(data)
        setIsLoading(false)
      }
      getMovieDetails()
    },

    [selectedId],
  )

  useEffect(
    function () {
      if (!title) return
      document.title = `Movie | ${title}`
      return function () {
        document.title = 'Jet-movie-app'
      }
    },
    [title],
  )
  return (
    <div className="details">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <header>
            <button className="btn-back" onClick={onCloseMovie}>
              &larr;
            </button>
            <img src={poster} alt={`poster of ${movie}`} />
            <div className="details-overview">
              {title}
              <p>
                {released} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span>⭐</span>
                {imdbRating} IMDb rating
              </p>
            </div>
          </header>
          <section>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRating
                    maxRating={10}
                    size={24}
                    onSetRating={setUserRating}
                  />
                  {userRating > 0 && (
                    <button className="btn-add" onClick={handleAdd}>
                      + Add to list
                    </button>
                  )}
                </>
              ) : (
                <p>
                  you rated with movie {watchedUserRating} <sapn>⭐</sapn>
                </p>
              )}
            </div>

            <p>
              <em>{plot}</em>
              <p>starring {actors}</p>
              <p>Directed by {director}</p>
            </p>
          </section>
        </>
      )}
    </div>
  )
}
export default MovieDetails

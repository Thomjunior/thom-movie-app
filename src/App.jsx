import NavBar from './components/NavBar'
import Main from './components/Main'
import { useState } from 'react'
import Logo from './components/Logo'
import Search from './components/Search'
import Result from './components/Result'
import WatchedSummary from './components/WatchedSummary'
import WatchedList from './components/WatchedList'
import MovieList from './components/MovieList'
import Loader from './components/Loader'
import Box from './components/Box'
import ErrorMessage from './components/ErrorMessage'
import MovieDetails from './components/MovieDetails'
import { useMovies } from './useMovies'
import { useLocalStorageState } from './useLocalStorageState'
export default function App() {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const { movies, isLoading, error } = useMovies(query, handleCloseMovie)
  const [watched, setWatched] = useLocalStorageState([], 'watched')
  function handleSelectMovie(id) {
    setSelectedId((selectedId) => (id === selectedId ? null : id))
  }
  function handleCloseMovie() {
    setSelectedId(null)
  }
  function handleWatched(movie) {
    setWatched((watched) => {
      return [...watched, movie]
    })
  }
  function handleDeleteWatched(id) {
    setWatched((watched) => watched.filter((movie) => movie.imdbID !== id))
  }

  return (
    <>
      <NavBar>
        <Logo />
        <Search query={query} setQuery={setQuery} />
        <Result movies={movies} />
      </NavBar>
      <Main>
        <Box>
          {isLoading && <Loader />}
          {!isLoading && !error && (
            <MovieList movies={movies} onSelectedId={handleSelectMovie} />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>
        <Box>
          {selectedId ? (
            <MovieDetails
              selectedId={selectedId}
              onCloseMovie={handleCloseMovie}
              onWatched={handleWatched}
              watched={watched}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedList
                watched={watched}
                onDeleteWatched={handleDeleteWatched}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  )
}

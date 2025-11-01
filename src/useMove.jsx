import { useEffect, useState } from 'react'
const KEY = '73fb228d'
export function useMove(selectedId) {
  const [movie, setMovie] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [userRating, setUserRating] = useState('')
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

    [selectedId, setUserRating],
  )
  return { isLoading, movie, userRating, setUserRating }
}

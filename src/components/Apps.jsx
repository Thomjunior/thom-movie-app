import { useEffect, useState } from 'react'

function Apps() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(
    function () {
      async function fetchWeather() {
        try {
          setIsLoading(true)
          const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
          )
          if (!res.ok) {
            setError('failed to fetch data from the Api')
          }
          const data = await res.json()
          setWeather(data)
          setIsLoading(false)
        } catch (err) {
          throw new Error('failed to load')
        }
      }
      console.log(error)
      fetchWeather()
    },

    [city, isLoading, error],
  )

  return (
    <div>
      <form>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </form>
    </div>
  )
}
export default Apps

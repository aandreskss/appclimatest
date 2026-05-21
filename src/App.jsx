import { useState } from 'react'
import { useWeather } from './hooks/useWeather'
import Header from './components/Header'
import WeatherScene from './components/WeatherScene'
import Recommendation from './components/Recommendation'
import CityComparison from './components/CityComparison'
import CitySearch from './components/CitySearch'
import './App.css'

export default function App() {
  const { data, loading, error, lastUpdate, refresh } = useWeather()
  const [customCities, setCustomCities] = useState([])

  const allCities = [...data, ...customCities]
  const best = allCities.length > 0 ? allCities.reduce((a, b) => (a.score > b.score ? a : b)) : null

  function handleAddCity(city) {
    setCustomCities((prev) => [...prev, city])
  }

  function handleRemoveCity(id) {
    setCustomCities((prev) => prev.filter((c) => c.id !== id))
  }

  const existingIds = allCities.map((c) => c.id)

  return (
    <div className="app">
      <Header lastUpdate={lastUpdate} loading={loading} onRefresh={refresh} />

      <main className="main-content">
        {loading && data.length === 0 && (
          <div className="loading-screen">
            <div className="loader" />
            <p>Cargando datos del clima...</p>
          </div>
        )}

        {error && (
          <div className="error-banner">
            <span>⚠️ Error al cargar datos: {error}</span>
            <button onClick={refresh} className="retry-btn">Reintentar</button>
          </div>
        )}

        {data.length > 0 && (
          <>
            <WeatherScene city={data[0]} />
            <Recommendation best={best} />
            <CitySearch onAddCity={handleAddCity} existingIds={existingIds} />
            <CityComparison cities={allCities} best={best} onRemoveCity={handleRemoveCity} />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Datos: <a href="https://wttr.in" target="_blank" rel="noopener noreferrer">wttr.in</a> · Actualización automática cada 10 min</p>
      </footer>
    </div>
  )
}

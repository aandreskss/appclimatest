import { useState } from 'react'
import { fetchCityData } from '../hooks/useWeather'

export default function CitySearch({ onAddCity, existingIds }) {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSearch(e) {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return

    setLoading(true)
    setError(null)
    try {
      const city = await fetchCityData(trimmed, trimmed)
      const baseId = `custom_${trimmed.toLowerCase().replace(/\s+/g, '_')}`
      const alreadyAdded = existingIds.some((id) => id.startsWith(baseId))
      if (alreadyAdded) {
        setError(`"${trimmed}" ya está en la comparativa`)
      } else {
        onAddCity(city)
        setQuery('')
      }
    } catch (err) {
      setError(err.message || 'No se pudo obtener el clima para ese lugar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="search-section">
      <h2 className="section-title">
        <span className="title-icon">🔍</span>
        Buscar otro lugar
      </h2>
      <form className="search-form" onSubmit={handleSearch}>
        <div className="search-input-wrap">
          <span className="search-input-icon">📍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Ej: Miami, Bogotá, Madrid, Tokyo..."
            value={query}
            onChange={(e) => { setQuery(e.target.value); setError(null) }}
            disabled={loading}
          />
        </div>
        <button className="search-btn" type="submit" disabled={loading || !query.trim()}>
          {loading ? <span className="btn-spinner" /> : 'Comparar'}
        </button>
      </form>
      {error && <p className="search-error">⚠️ {error}</p>}
    </div>
  )
}

import WeatherCard from './WeatherCard'

export default function CityComparison({ cities, best, onRemoveCity }) {
  const sorted = [...cities].sort((a, b) => b.score - a.score)

  return (
    <section className="comparison-section">
      <h2 className="section-title">
        <span className="title-icon">🗺️</span>
        Comparativa de ciudades
        <span className="city-count">{cities.length}</span>
      </h2>
      <div className="cities-grid">
        {sorted.map((city) => (
          <WeatherCard
            key={city.id}
            city={city}
            isRecommended={best && city.id === best.id}
            onRemove={onRemoveCity}
          />
        ))}
      </div>
    </section>
  )
}

import { getWeatherInfo } from '../hooks/useWeather'

export default function WeatherCard({ city, isRecommended, onRemove }) {
  const info = getWeatherInfo(city.code)

  return (
    <div className={`weather-card ${isRecommended ? 'recommended' : ''} ${city.custom ? 'custom' : ''}`}>
      {isRecommended && <span className="badge">⭐ Mejor clima</span>}
      {city.custom && onRemove && (
        <button className="remove-btn" onClick={() => onRemove(city.id)} title="Eliminar">✕</button>
      )}
      <div className="card-header">
        <div>
          <h3 className="city-name">{city.name}</h3>
          <p className="city-desc">{info.label}</p>
        </div>
        <span className="weather-icon">{info.icon}</span>
      </div>

      <div className="temp-main">
        <span className="temp-value">{Math.round(city.temp)}°</span>
        <span className="temp-unit">C</span>
      </div>

      <div className="temp-range">
        <span className="temp-min">↓ {Math.round(city.minTemp)}°</span>
        <span className="temp-max">↑ {Math.round(city.maxTemp)}°</span>
        <span className="feels-like">ST: {Math.round(city.feelsLike)}°</span>
      </div>

      <div className="card-stats">
        <div className="stat">
          <span className="stat-icon">💧</span>
          <span className="stat-label">Humedad</span>
          <span className="stat-value">{city.humidity}%</span>
        </div>
        <div className="stat">
          <span className="stat-icon">💨</span>
          <span className="stat-label">Viento</span>
          <span className="stat-value">{city.wind} km/h</span>
        </div>
      </div>

      <div className="score-bar-container">
        <div className="score-label">
          <span>Índice de confort</span>
          <span className="score-number">{city.score}/100</span>
        </div>
        <div className="score-bar">
          <div
            className="score-fill"
            style={{ width: `${city.score}%`, '--score': city.score }}
          />
        </div>
      </div>
    </div>
  )
}

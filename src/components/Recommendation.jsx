import { getWeatherInfo } from '../hooks/useWeather'
import WhatsAppShare from './WhatsAppShare'

export default function Recommendation({ best }) {
  if (!best) return null
  const info = getWeatherInfo(best.code)

  const scoreColor =
    best.score >= 75 ? '#00d4ff' : best.score >= 50 ? '#f59e0b' : '#ef4444'

  return (
    <section className="recommendation-section">
      <h2 className="section-title">
        <span className="title-icon">⭐</span>
        Destino recomendado hoy
      </h2>

      <div className="recommendation-card">
        <div className="rec-left">
          <div className="rec-city-icon">{info.icon}</div>
          <div>
            <h3 className="rec-city-name">{best.name}</h3>
            <p className="rec-desc">{info.label}</p>
          </div>
        </div>

        <div className="rec-temp-block">
          <span className="rec-temp">{Math.round(best.temp)}°C</span>
          <span className="rec-range">
            {Math.round(best.minTemp)}° / {Math.round(best.maxTemp)}°
          </span>
        </div>

        <div className="rec-score-block">
          <div className="rec-score-ring" style={{ '--color': scoreColor }}>
            <svg viewBox="0 0 36 36" className="score-ring-svg">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#2a2a4a"
                strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={scoreColor}
                strokeWidth="3"
                strokeDasharray={`${best.score}, 100`}
                strokeLinecap="round"
              />
              <text x="18" y="20.35" className="score-ring-text">{best.score}</text>
            </svg>
          </div>
          <span className="score-caption">confort</span>
        </div>
      </div>

      <div className="reasons-list">
        {best.reasons.map((r, i) => (
          <span key={i} className="reason-tag">{r}</span>
        ))}
      </div>

      <div className="rec-stats">
        <div className="rec-stat">
          <span>💧</span>
          <span>Humedad: <strong>{best.humidity}%</strong></span>
        </div>
        <div className="rec-stat">
          <span>💨</span>
          <span>Viento: <strong>{best.wind} km/h {best.windDir}</strong></span>
        </div>
        <div className="rec-stat">
          <span>🤗</span>
          <span>Sensación: <strong>{Math.round(best.feelsLike)}°C</strong></span>
        </div>
      </div>

      <div className="share-container">
        <p className="share-hint">¡Comparte el plan con alguien!</p>
        <WhatsAppShare city={best} variant="large" />
      </div>
    </section>
  )
}

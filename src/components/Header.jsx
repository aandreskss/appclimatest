export default function Header({ lastUpdate, loading, onRefresh }) {
  const timeStr = lastUpdate
    ? lastUpdate.toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit' })
    : null

  return (
    <header className="app-header">
      <div className="header-left">
        <div className="logo">
          <span className="logo-icon">🌤️</span>
          <span className="logo-text">Clim<span className="logo-accent">app</span></span>
        </div>
        <p className="header-subtitle">Venezuela · Clima en tiempo real</p>
      </div>
      <div className="header-right">
        {timeStr && (
          <span className="last-update">Actualizado: {timeStr}</span>
        )}
        <button
          className={`refresh-btn ${loading ? 'spinning' : ''}`}
          onClick={onRefresh}
          disabled={loading}
          title="Actualizar"
        >
          ↻
        </button>
      </div>
    </header>
  )
}

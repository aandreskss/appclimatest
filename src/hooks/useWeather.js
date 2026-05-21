import { useState, useEffect, useCallback } from 'react'

const CITIES = [
  { id: 'caracas', name: 'Caracas', query: 'Caracas,Venezuela' },
  { id: 'laguaira', name: 'La Guaira', query: 'La+Guaira,Venezuela' },
  { id: 'maracay', name: 'Maracay', query: 'Maracay,Venezuela' },
  { id: 'valencia', name: 'Valencia', query: 'Valencia,Venezuela' },
  { id: 'merida', name: 'Mérida', query: 'Merida,Venezuela' },
  { id: 'barquisimeto', name: 'Barquisimeto', query: 'Barquisimeto,Venezuela' },
]

const WEATHER_CODES = {
  113: { icon: '☀️', label: 'Despejado', sky: 100 },
  116: { icon: '⛅', label: 'Parcialmente nublado', sky: 70 },
  119: { icon: '☁️', label: 'Nublado', sky: 40 },
  122: { icon: '☁️', label: 'Muy nublado', sky: 30 },
  143: { icon: '🌫️', label: 'Niebla', sky: 25 },
  176: { icon: '🌦️', label: 'Lluvia ligera', sky: 15 },
  185: { icon: '🌧️', label: 'Llovizna', sky: 10 },
  200: { icon: '⛈️', label: 'Tormenta', sky: 5 },
  227: { icon: '❄️', label: 'Nevada', sky: 20 },
  230: { icon: '❄️', label: 'Nevisca', sky: 15 },
  248: { icon: '🌫️', label: 'Neblina', sky: 25 },
  260: { icon: '🌫️', label: 'Neblina helada', sky: 20 },
  263: { icon: '🌦️', label: 'Llovizna leve', sky: 20 },
  266: { icon: '🌧️', label: 'Llovizna', sky: 15 },
  281: { icon: '🌧️', label: 'Llovizna helada', sky: 10 },
  284: { icon: '🌧️', label: 'Llovizna pesada', sky: 8 },
  293: { icon: '🌦️', label: 'Lluvia leve', sky: 20 },
  296: { icon: '🌧️', label: 'Lluvia', sky: 15 },
  299: { icon: '🌧️', label: 'Lluvia moderada', sky: 10 },
  302: { icon: '🌧️', label: 'Lluvia fuerte', sky: 5 },
  305: { icon: '🌧️', label: 'Lluvia intensa', sky: 5 },
  308: { icon: '🌧️', label: 'Lluvia torrencial', sky: 3 },
  311: { icon: '🌧️', label: 'Lluvia helada leve', sky: 10 },
  314: { icon: '🌧️', label: 'Lluvia helada', sky: 8 },
  317: { icon: '🌨️', label: 'Aguanieve leve', sky: 10 },
  320: { icon: '🌨️', label: 'Aguanieve', sky: 8 },
  323: { icon: '❄️', label: 'Nevada leve', sky: 10 },
  326: { icon: '❄️', label: 'Nevada', sky: 8 },
  329: { icon: '❄️', label: 'Nevada moderada', sky: 5 },
  332: { icon: '❄️', label: 'Nevada fuerte', sky: 3 },
  335: { icon: '❄️', label: 'Nevada intensa', sky: 2 },
  338: { icon: '❄️', label: 'Nevada muy fuerte', sky: 1 },
  350: { icon: '🌨️', label: 'Granizo', sky: 5 },
  353: { icon: '🌦️', label: 'Chubascos leves', sky: 15 },
  356: { icon: '🌧️', label: 'Chubascos', sky: 10 },
  359: { icon: '🌧️', label: 'Chubascos fuertes', sky: 5 },
  362: { icon: '🌨️', label: 'Aguanieve', sky: 8 },
  365: { icon: '🌨️', label: 'Aguanieve fuerte', sky: 5 },
  368: { icon: '❄️', label: 'Nieve leve', sky: 10 },
  371: { icon: '❄️', label: 'Nieve fuerte', sky: 5 },
  374: { icon: '🌨️', label: 'Granizo leve', sky: 8 },
  377: { icon: '🌨️', label: 'Granizo', sky: 5 },
  386: { icon: '⛈️', label: 'Tormenta eléctrica', sky: 3 },
  389: { icon: '⛈️', label: 'Tormenta fuerte', sky: 2 },
  392: { icon: '⛈️', label: 'Tormenta con nieve', sky: 2 },
  395: { icon: '⛈️', label: 'Tormenta intensa', sky: 1 },
}

export function getWeatherInfo(code) {
  const c = parseInt(code)
  if (WEATHER_CODES[c]) return WEATHER_CODES[c]
  // fallback: buscar el más cercano
  const keys = Object.keys(WEATHER_CODES).map(Number).sort((a, b) => a - b)
  const closest = keys.reduce((prev, curr) =>
    Math.abs(curr - c) < Math.abs(prev - c) ? curr : prev
  )
  return WEATHER_CODES[closest] || { icon: '🌡️', label: 'Desconocido', sky: 50 }
}

function calcScore(current, weatherCode) {
  const temp = parseFloat(current.temp_C)
  const humidity = parseFloat(current.humidity)
  const wind = parseFloat(current.windspeedKmph)
  const info = getWeatherInfo(weatherCode)

  const tempIdeal = temp >= 22 && temp <= 27
  const tempScore = tempIdeal ? 100 : Math.max(0, 100 - Math.abs(temp - 24.5) * 5)
  const humidityScore = Math.max(0, 100 - Math.max(0, humidity - 50) * 2)
  const windScore = Math.max(0, 100 - wind * 2)
  const skyScore = info.sky

  const total = Math.round((tempScore * 0.35 + humidityScore * 0.25 + windScore * 0.2 + skyScore * 0.2))

  const reasons = []
  if (tempIdeal) reasons.push('🌡️ Temperatura ideal')
  else if (temp < 22) reasons.push('🥶 Algo fresco')
  else reasons.push('🔥 Caluroso')
  if (humidity < 60) reasons.push('💧 Humedad agradable')
  else reasons.push('💦 Alta humedad')
  if (wind < 20) reasons.push('🍃 Viento suave')
  else reasons.push('💨 Viento fuerte')
  if (skyScore >= 70) reasons.push('☀️ Cielo despejado')
  else if (skyScore >= 40) reasons.push('⛅ Parcialmente nublado')
  else reasons.push('🌧️ Condiciones de lluvia')

  return { total, reasons }
}

function parseCityWeather(city, json) {
  const current = json.current_condition[0]
  const forecast = json.weather[0]
  const code = current.weatherCode
  const { total: score, reasons } = calcScore(current, code)
  return {
    ...city,
    temp: parseFloat(current.temp_C),
    feelsLike: parseFloat(current.FeelsLikeC),
    humidity: parseFloat(current.humidity),
    wind: parseFloat(current.windspeedKmph),
    windDir: current.winddir16Point,
    desc: current.weatherDesc[0].value,
    code,
    minTemp: parseFloat(forecast.mintempC),
    maxTemp: parseFloat(forecast.maxtempC),
    score,
    reasons,
  }
}

export async function fetchCityData(query, displayName) {
  const encoded = encodeURIComponent(query)
  const res = await fetch(`https://wttr.in/${encoded}?format=j1`)
  if (!res.ok) throw new Error(`No se encontró "${displayName}"`)
  const json = await res.json()
  const id = `custom_${query.toLowerCase().replace(/\s+/g, '_')}_${Date.now()}`
  return parseCityWeather({ id, name: displayName, query, custom: true }, json)
}

export function useWeather() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const results = await Promise.all(
        CITIES.map(async (city) => {
          const res = await fetch(`https://wttr.in/${city.query}?format=j1`)
          if (!res.ok) throw new Error(`Error fetching ${city.name}`)
          const json = await res.json()
          return parseCityWeather(city, json)
        })
      )
      setData(results)
      setLastUpdate(new Date())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
    const interval = setInterval(fetchAll, 10 * 60 * 1000)
    return () => clearInterval(interval)
  }, [fetchAll])

  const best = data.length > 0 ? data.reduce((a, b) => (a.score > b.score ? a : b)) : null

  return { data, loading, error, lastUpdate, best, refresh: fetchAll }
}

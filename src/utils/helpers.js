// Formatea timestamp Unix a "Tue 14 Apr"
export function formatDate(unixTimestamp) {
  const date = new Date(unixTimestamp * 1000)
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

// Formatea timestamp para los cards del forecast "Wed 15 Apr"
export function formatForecastDate(unixTimestamp) {
  const date = new Date(unixTimestamp * 1000)
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

// Mapea los grados del viento a una dirección (N, NE, ESE, etc.)
export function getWindDir(deg) {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  return dirs[Math.round(deg / 22.5) % 16]
}

// Devuelve la ruta local del ícono según el código de OpenWeather (ej: "04d")
export function getWeatherIcon(iconCode) {
  return `/icons/${iconCode}.png`
}

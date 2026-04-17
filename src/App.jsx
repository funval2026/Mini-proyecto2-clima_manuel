import { useState, useEffect } from 'react'
import axios from 'axios'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import SearchModal from './components/SearchModal'

const API_KEY = import.meta.env.VITE_API_KEY
const IPINFO_TOKEN = import.meta.env.VITE_IPINFO_TOKEN

// Agrupa el forecast de 3h en días y saca min/max de cada día
function processForecast(list) {
  const days = {}
  list.forEach((item) => {
    const date = item.dt_txt.split(' ')[0]
    if (!days[date]) {
      days[date] = { ...item, tempMin: item.main.temp_min, tempMax: item.main.temp_max }
    } else {
      days[date].tempMin = Math.min(days[date].tempMin, item.main.temp_min)
      days[date].tempMax = Math.max(days[date].tempMax, item.main.temp_max)
    }
  })
  // Saltamos el día de hoy (primer elemento), tomamos los siguientes 5
  return Object.values(days).slice(1, 6)
}

export default function App() {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [unit, setUnit] = useState('C')
  const [searchOpen, setSearchOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Fetch por nombre de ciudad
  const fetchByCity = async (city) => {
    setLoading(true)
    setError(null)
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`),
        axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`),
      ])
      setWeather(weatherRes.data)
      setForecast(processForecast(forecastRes.data.list))
    } catch {
      setError('Ciudad no encontrada')
    } finally {
      setLoading(false)
    }
  }

  // Fetch por coordenadas
  const fetchByCoords = async (lat, lon) => {
    setLoading(true)
    setError(null)
    try {
      const [weatherRes, forecastRes] = await Promise.all([
        axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
        axios.get(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
      ])
      setWeather(weatherRes.data)
      setForecast(processForecast(forecastRes.data.list))
    } catch {
      setError('No se pudo obtener el clima')
    } finally {
      setLoading(false)
    }
  }

  // Botón de ubicación: pide geolocalización del navegador, fallback a IP
  const handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
        async () => {
          // Fallback: detectar ciudad por IP
          try {
            const res = await axios.get(`https://ipinfo.io/json?token=${IPINFO_TOKEN}`)
            const [lat, lon] = res.data.loc.split(',')
            fetchByCoords(parseFloat(lat), parseFloat(lon))
          } catch {
            fetchByCity('Buenos Aires')
          }
        }
      )
    }
  }

  // Convertidor de temperatura según la unidad activa
  const convertTemp = (tempC) => {
    if (unit === 'F') return Math.round(tempC * 9 / 5 + 32)
    return Math.round(tempC)
  }

  // Carga inicial
  useEffect(() => {
    fetchByCity('Capitán Sarmiento')
  }, [])

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#1E213A]">
      <Sidebar
        weather={weather}
        unit={unit}
        convertTemp={convertTemp}
        loading={loading}
        onSearchOpen={() => setSearchOpen(true)}
        onLocation={handleLocation}
      />
      <MainContent
        weather={weather}
        forecast={forecast}
        unit={unit}
        setUnit={setUnit}
        convertTemp={convertTemp}
      />
      {searchOpen && (
        <SearchModal
          onClose={() => setSearchOpen(false)}
          onSelect={(city) => {
            fetchByCity(city)
            setSearchOpen(false)
          }}
        />
      )}
    </div>
  )
}

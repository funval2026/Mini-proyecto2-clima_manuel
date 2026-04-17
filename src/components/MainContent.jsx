import ForecastCard from './ForecastCard'
import { getWindDir } from '../utils/helpers'

export default function MainContent({ weather, forecast, unit, setUnit, convertTemp }) {
  const humidity = weather?.main?.humidity ?? 0
  const windSpeed = weather?.wind?.speed ?? 0
  const windDeg = weather?.wind?.deg ?? 0
  const visibility = weather ? (weather.visibility / 1000).toFixed(2) : '--'
  const pressure = weather?.main?.pressure ?? '--'

  return (
    <main className="flex-1 px-6 md:px-12 py-8 flex flex-col">

      {/* Toggle °C / °F */}
      <div className="flex justify-end gap-3 mb-8">
        <button
          onClick={() => setUnit('C')}
          className={`w-10 h-10 rounded-full text-sm font-bold transition-colors
            ${unit === 'C' ? 'bg-white text-[#1E213A]' : 'bg-[#585676] text-white hover:bg-[#6B698A]'}`}
        >
          °C
        </button>
        <button
          onClick={() => setUnit('F')}
          className={`w-10 h-10 rounded-full text-sm font-bold transition-colors
            ${unit === 'F' ? 'bg-white text-[#1E213A]' : 'bg-[#585676] text-white hover:bg-[#6B698A]'}`}
        >
          °F
        </button>
      </div>

      {/* Forecast de 5 días */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-12">
        {forecast.map((day, i) => (
          <ForecastCard key={i} day={day} index={i} convertTemp={convertTemp} unit={unit} />
        ))}
        {/* Placeholders mientras carga */}
        {forecast.length === 0 &&
          Array(5).fill(null).map((_, i) => (
            <div key={i} className="bg-[#1B1E3F] h-36 animate-pulse rounded" />
          ))
        }
      </div>

      {/* Today's Highlights */}
      <h2 className="text-xl font-bold text-white mb-6">Today's Highlights</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">

        {/* Wind Status */}
        <div className="bg-[#1B1E3F] p-6 flex flex-col items-center gap-4">
          <p className="text-[#A09FB1] text-sm">Wind status</p>
          <p className="text-6xl font-bold text-white">
            {windSpeed.toFixed(2)}<span className="text-3xl font-medium ml-1">ms</span>
          </p>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full bg-[#585676] flex items-center justify-center"
              style={{ transform: `rotate(${windDeg}deg)` }}
            >
              {/* Ícono de navegación/flecha — reemplazá con tu ícono */}
              <img src="/icons/navigation.svg" alt="wind" className="w-4 h-4"
                onError={(e) => { e.target.style.display='none'; e.target.parentElement.innerHTML += '➤' }} />
            </div>
            <span className="text-[#88869D] text-sm">{getWindDir(windDeg)}</span>
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-[#1B1E3F] p-6 flex flex-col items-center gap-4">
          <p className="text-[#A09FB1] text-sm">Humidity</p>
          <p className="text-6xl font-bold text-white">
            {humidity}<span className="text-3xl font-medium ml-1">%</span>
          </p>
          {/* Barra de progreso */}
          <div className="w-full">
            <div className="flex justify-between text-xs text-[#A09FB1] mb-1">
              <span>0</span><span>50</span><span>100</span>
            </div>
            <div className="w-full h-2 bg-[#585676] rounded-full overflow-hidden">
              <div
                className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                style={{ width: `${humidity}%` }}
              />
            </div>
            <p className="text-right text-xs text-[#A09FB1] mt-1">%</p>
          </div>
        </div>

        {/* Visibility */}
        <div className="bg-[#1B1E3F] p-6 flex flex-col items-center gap-4">
          <p className="text-[#A09FB1] text-sm">Visibility</p>
          <p className="text-6xl font-bold text-white">
            {visibility}<span className="text-3xl font-medium ml-2">km</span>
          </p>
        </div>

        {/* Air Pressure */}
        <div className="bg-[#1B1E3F] p-6 flex flex-col items-center gap-4">
          <p className="text-[#A09FB1] text-sm">Air Pressure</p>
          <p className="text-6xl font-bold text-white">
            {pressure}<span className="text-3xl font-medium ml-2">mb</span>
          </p>
        </div>

      </div>

      {/* Footer */}
      <p className="text-center text-[#A09FB1] text-xs mt-auto">
        Created by <strong>JoregeSosa</strong> - devChallenges.io
      </p>
    </main>
  )
}

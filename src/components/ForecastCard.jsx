import { formatForecastDate, getWeatherIcon } from '../utils/helpers'

export default function ForecastCard({ day, index, convertTemp, unit }) {
  const label = index === 0 ? 'Tomorrow' : formatForecastDate(day.dt)
  const iconUrl = getWeatherIcon(day.weather[0]?.icon)

  return (
    <div className="bg-[#1B1E3F] flex flex-col items-center py-4 px-3 gap-3">
      <p className="text-white text-sm font-medium">{label}</p>
      <img src={iconUrl} alt={day.weather[0]?.description} className="w-12 h-12 object-contain" />
      <div className="flex gap-3 text-sm">
        <span className="text-white font-medium">{convertTemp(day.tempMax)}°{unit}</span>
        <span className="text-[#A09FB1]">{convertTemp(day.tempMin)}°{unit}</span>
      </div>
    </div>
  )
}

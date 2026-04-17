import { formatDate, getWeatherIcon } from "../utils/helpers";

export default function Sidebar({
  weather,
  unit,
  convertTemp,
  loading,
  onSearchOpen,
  onLocation,
}) {
  const iconCode = weather?.weather?.[0]?.icon;
  const iconUrl = iconCode ? getWeatherIcon(iconCode) : null;

  return (
    <aside className="w-full md:w-[375px] md:min-h-screen bg-[#1B1E3F] flex flex-col items-center px-6 py-8 relative overflow-hidden shrink-0">
      <img
        src="/Cloud-background.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
      />
      {/* Botones superiores */}
      <div className="w-full flex justify-between items-center z-10">
        <button
          onClick={onSearchOpen}
          className="px-4 py-2 bg-[#6E707A] text-white text-sm font-medium hover:bg-[#8B8D97] transition-colors"
        >
          Search for places
        </button>
        <button
          onClick={onLocation}
          className="w-10 h-10 rounded-full bg-[#6E707A] flex items-center justify-center hover:bg-[#8B8D97] transition-colors"
          title="Mi ubicación"
        >
          <img src="/icons/location.svg" alt="location" className="w-5 h-5" />
        </button>
      </div>
      {/* Ícono del clima */}
      falta
      {/* Temperatura */}
      <div>
        <p className="text-[144px] font-medium text-yellow-200 leading-none">
          {weather ? convertTemp(weather.main.temp) : "--"}
        </p>
      </div>
      {/* Descripción */}
      <p className="z-10 mt-4 text-2xl font-semibold text-[#A09FB1] capitalize">
        {weather?.weather?.[0]?.description || "..."}
      </p>
      {/* Fecha y ciudad */}
      <div className="z-10 mt-8 flex flex-col items-center gap-4"></div>
    </aside>
  );
}

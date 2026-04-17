import { useState, useRef, useEffect } from 'react'

export default function SearchModal({ onClose, onSelect }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [cities, setCities] = useState([])
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
    fetch('/cities.json')
      .then((res) => res.json())
      .then((data) => setCities(data))
      .catch(() => console.error('No se pudo cargar cities.json'))
  }, [])

  const handleChange = (e) => {
    const val = e.target.value
    setQuery(val)
    if (val.trim().length < 2) { setSuggestions([]); return }
    const lower = val.toLowerCase()
    setSuggestions(cities.filter((c) => c.name.toLowerCase().startsWith(lower)).slice(0, 8))
  }

  const handleSearch = () => { if (query.trim()) onSelect(query.trim()) }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
    if (e.key === 'Escape') onClose()
  }

 return (
    <div className="fixed inset-0 bg-[#1B1E3F] z-50 flex flex-col px-6 py-8 md:w-[375px]">

      <div className="flex justify-end mb-6">
        <button onClick={onClose} className="hover:opacity-70 transition-opacity">
          <img src="/icons/close.svg" alt="close" className="w-6 h-6" />
        </button>
      </div>

      <div className="flex gap-3 mb-6">
        <div className="flex-1 flex items-center border border-[#616475] px-3">
          <img src="/icons/search.svg" alt="search" className="w-4 h-4 mr-2 opacity-60" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="search location"
            className="flex-1 bg-transparent text-white placeholder-[#616475] py-3 text-sm outline-none"
          />
        </div>
        <button onClick={handleSearch} className="bg-[#3C47E9] text-white px-4 py-3 text-sm font-medium hover:bg-[#5261EE] transition-colors">
          Search
        </button>
      </div>

      <ul className="flex flex-col gap-1">
        {suggestions.map((city) => (
          <li key={city.id}>
            <button
              onClick={() => onSelect(city.name)}
              className="w-full text-left px-4 py-3 text-white text-sm border border-transparent hover:border-white transition-colors"
            >
              {city.name}, <span className="text-[#A09FB1]">{city.country_code}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

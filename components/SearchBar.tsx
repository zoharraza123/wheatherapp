'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, MapPin } from 'lucide-react'

interface SearchBarProps {
  onSearch: (city: string) => void
  isLoading: boolean
}

const SearchBar = ({ onSearch, isLoading }: SearchBarProps) => {
  const [city, setCity] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (city.trim()) {
      onSearch(city.trim())
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto mb-8"
    >
      <div className="glass-morphism rounded-2xl p-4 flex items-center space-x-3">
        <MapPin size={20} className="text-white/70" />
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          disabled={isLoading}
          className="flex-1 bg-transparent text-white placeholder-white/50 outline-none text-lg disabled:opacity-50"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          disabled={isLoading || !city.trim()}
          className="bg-white/20 hover:bg-white/30 disabled:bg-white/10 disabled:cursor-not-allowed rounded-xl p-3 transition-colors duration-200"
        >
          <Search size={20} className="text-white" />
        </motion.button>
      </div>
    </motion.form>
  )
}

export default SearchBar
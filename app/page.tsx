'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Thermometer } from 'lucide-react'
import SearchBar from '@/components/SearchBar'
import WeatherCard from '@/components/WeatherCard'
import ErrorMessage from '@/components/ErrorMessage'
import ForecastCard from '@/components/ForecastCard'
import { getCurrentWeather, getForecast, getBackgroundClass } from '@/lib/weather'
import type { WeatherData, ForecastData } from '@/lib/weather'

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastData[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C')

  const handleSearch = useCallback(async (city: string) => {
    setIsLoading(true)
    setError(null)
    setWeather(null)
    setForecast([])

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city)
      ])
      
      setWeather(weatherData)
      setForecast(forecastData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const toggleTempUnit = () => {
    setTempUnit(prev => prev === 'C' ? 'F' : 'C')
  }

  const backgroundClass = weather ? getBackgroundClass(weather.main) : 'bg-gradient-default'

  return (
    <main className={`min-h-screen ${backgroundClass} transition-all duration-1000 ease-in-out`}>
      <div className="min-h-screen px-4 py-8 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-white mb-2"
          >
            Weather App
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/80 text-lg md:text-xl"
          >
            Get real-time weather information for any city
          </motion.p>
        </motion.div>

        <div className="w-full max-w-md mx-auto">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />

          {weather && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={toggleTempUnit}
              className="glass-morphism rounded-xl p-3 mb-4 mx-auto flex items-center space-x-2 text-white hover:bg-white/20 transition-colors duration-200"
            >
              <Thermometer size={18} />
              <span>°{tempUnit}</span>
            </motion.button>
          )}

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ErrorMessage message={error} />
              </motion.div>
            )}

            {(isLoading || weather) && (
              <motion.div
                key="weather"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <WeatherCard 
                  weather={weather!} 
                  isLoading={isLoading} 
                  tempUnit={tempUnit}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {forecast.length > 0 && (
            <ForecastCard forecast={forecast} tempUnit={tempUnit} />
          )}
        </div>

        {!weather && !isLoading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-8"
          >
            <p className="text-white/60 text-lg">
              Enter a city name to get started
            </p>
          </motion.div>
        )}
      </div>
    </main>
  )
}
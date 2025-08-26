'use client'

import { motion } from 'framer-motion'
import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, Thermometer, Eye } from 'lucide-react'

interface WeatherData {
  name: string
  country: string
  temp: number
  feelsLike: number
  humidity: number
  windSpeed: number
  description: string
  icon: string
  main: string
}

interface WeatherCardProps {
  weather: WeatherData
  isLoading: boolean
  tempUnit: 'C' | 'F'
}

const WeatherCard = ({ weather, isLoading, tempUnit }: WeatherCardProps) => {
  const getWeatherIcon = (main: string, size = 80) => {
    const iconProps = { size, className: "weather-icon text-white" }
    
    switch (main.toLowerCase()) {
      case 'clear':
        return <Sun {...iconProps} className="weather-icon text-yellow-300" />
      case 'clouds':
        return <Cloud {...iconProps} />
      case 'rain':
        return <CloudRain {...iconProps} className="weather-icon text-blue-300" />
      case 'snow':
        return <CloudSnow {...iconProps} className="weather-icon text-blue-100" />
      default:
        return <Cloud {...iconProps} />
    }
  }

  const convertTemp = (temp: number) => {
    if (tempUnit === 'F') {
      return Math.round((temp * 9/5) + 32)
    }
    return Math.round(temp)
  }

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-morphism rounded-3xl p-8 w-full max-w-md mx-auto"
      >
        <div className="animate-pulse">
          <div className="h-6 bg-white/20 rounded mb-4"></div>
          <div className="h-20 bg-white/20 rounded-full w-20 mx-auto mb-4"></div>
          <div className="h-12 bg-white/20 rounded mb-6"></div>
          <div className="space-y-3">
            <div className="h-4 bg-white/20 rounded"></div>
            <div className="h-4 bg-white/20 rounded"></div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-morphism rounded-3xl p-8 w-full max-w-md mx-auto text-white"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-6"
      >
        <h2 className="text-2xl font-semibold mb-1">
          {weather.name}, {weather.country}
        </h2>
        <p className="text-white/80 capitalize text-lg">
          {weather.description}
        </p>
      </motion.div>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        className="flex items-center justify-center mb-6"
      >
        {getWeatherIcon(weather.main, 100)}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center mb-8"
      >
        <div className="text-6xl font-light mb-2">
          {convertTemp(weather.temp)}°{tempUnit}
        </div>
        <div className="text-white/80">
          Feels like {convertTemp(weather.feelsLike)}°{tempUnit}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 gap-4"
      >
        <div className="glass-morphism-dark rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Droplets size={20} className="text-blue-300" />
            <span className="text-sm text-white/80">Humidity</span>
          </div>
          <div className="text-xl font-semibold">{weather.humidity}%</div>
        </div>

        <div className="glass-morphism-dark rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Wind size={20} className="text-green-300" />
            <span className="text-sm text-white/80">Wind</span>
          </div>
          <div className="text-xl font-semibold">{weather.windSpeed} m/s</div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default WeatherCard
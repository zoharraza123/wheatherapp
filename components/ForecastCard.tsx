'use client'

import { motion } from 'framer-motion'
import { Cloud, Sun, CloudRain, CloudSnow } from 'lucide-react'

interface ForecastData {
  date: string
  temp_max: number
  temp_min: number
  main: string
  description: string
}

interface ForecastCardProps {
  forecast: ForecastData[]
  tempUnit: 'C' | 'F'
}

const ForecastCard = ({ forecast, tempUnit }: ForecastCardProps) => {
  const getWeatherIcon = (main: string, size = 32) => {
    const iconProps = { size, className: "weather-icon" }
    
    switch (main.toLowerCase()) {
      case 'clear':
        return <Sun {...iconProps} className="weather-icon text-yellow-300" />
      case 'clouds':
        return <Cloud {...iconProps} className="text-white/80" />
      case 'rain':
        return <CloudRain {...iconProps} className="weather-icon text-blue-300" />
      case 'snow':
        return <CloudSnow {...iconProps} className="weather-icon text-blue-100" />
      default:
        return <Cloud {...iconProps} className="text-white/80" />
    }
  }

  const convertTemp = (temp: number) => {
    if (tempUnit === 'F') {
      return Math.round((temp * 9/5) + 32)
    }
    return Math.round(temp)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  if (!forecast.length) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="glass-morphism rounded-3xl p-6 w-full max-w-md mx-auto text-white mt-6"
    >
      <h3 className="text-xl font-semibold mb-4 text-center">5-Day Forecast</h3>
      <div className="space-y-3">
        {forecast.map((day, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className="glass-morphism-dark rounded-xl p-3 flex items-center justify-between"
          >
            <div className="flex items-center space-x-3">
              {getWeatherIcon(day.main)}
              <div>
                <div className="font-medium">{formatDate(day.date)}</div>
                <div className="text-sm text-white/70 capitalize">{day.description}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold">
                {convertTemp(day.temp_max)}°{tempUnit}
              </div>
              <div className="text-sm text-white/70">
                {convertTemp(day.temp_min)}°{tempUnit}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default ForecastCard
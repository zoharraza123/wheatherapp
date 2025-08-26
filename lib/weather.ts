// 🌤️ Weather App API Configuration
// This app works out-of-the-box with a built-in demo API key
// To use your own API key: Replace DEMO_API_KEY below or add NEXT_PUBLIC_OPENWEATHER_API_KEY to .env.local

export interface WeatherData {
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

export interface ForecastData {
  date: string
  temp_max: number
  temp_min: number
  main: string
  description: string
}


const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// 🔑 Demo API Key - Replace this line with your own key when ready
const DEMO_API_KEY = 'b6907d289e10d714a6e88b30761fae22'

// Function to get API key - works out-of-the-box with demo key
function getApiKey(): string {
  // First try environment variable (if you want to use your own key)
  const envApiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY
  
  // Debug: Log which key source we're using (remove this in production)
  console.log('Environment API key:', envApiKey ? `${envApiKey.slice(0, 8)}...` : 'not found')
  
  // If no env key is set, use the built-in demo key
  if (!envApiKey || envApiKey === 'your_actual_api_key_here') {
    console.log('Using demo API key')
    return DEMO_API_KEY
  }
  
  console.log('Using environment API key')
  return envApiKey
}

export async function getCurrentWeather(city: string): Promise<WeatherData> {
  try {
    const API_KEY = getApiKey()
    
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    )

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`City "${city}" not found. Please check the spelling and try again.`)
      }
      if (response.status === 401) {
        throw new Error('API key issue. The demo key might have reached its rate limit. Consider getting your own free API key from OpenWeatherMap.')
      }
      throw new Error(`Weather service error: ${response.status}`)
    }

    const data = await response.json()

    return {
      name: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      main: data.weather[0].main,
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to fetch weather data. Please try again.')
  }
}

export async function getForecast(city: string): Promise<ForecastData[]> {
  try {
    const API_KEY = getApiKey()
    
    const response = await fetch(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    )

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('API key issue for forecast data. The demo key might have reached its rate limit.')
      }
      throw new Error('Failed to fetch forecast data')
    }

    const data = await response.json()

    const dailyForecasts: { [key: string]: any } = {}
    
    data.list.forEach((item: any) => {
      const date = item.dt_txt.split(' ')[0]
      if (!dailyForecasts[date]) {
        dailyForecasts[date] = {
          date,
          temp_max: item.main.temp_max,
          temp_min: item.main.temp_min,
          main: item.weather[0].main,
          description: item.weather[0].description,
        }
      } else {
        dailyForecasts[date].temp_max = Math.max(
          dailyForecasts[date].temp_max,
          item.main.temp_max
        )
        dailyForecasts[date].temp_min = Math.min(
          dailyForecasts[date].temp_min,
          item.main.temp_min
        )
      }
    })

    return Object.values(dailyForecasts).slice(1, 6) as ForecastData[]
  } catch (error) {
    console.error('Error fetching forecast:', error)
    return []
  }
}

export function getBackgroundClass(weatherMain: string): string {
  const weatherLower = weatherMain.toLowerCase()
  const hour = new Date().getHours()
  const isNight = hour < 6 || hour > 20

  if (isNight) {
    return 'bg-gradient-night'
  }

  switch (weatherLower) {
    case 'clear':
      return 'bg-gradient-sunny'
    case 'clouds':
      return 'bg-gradient-cloudy'
    case 'rain':
    case 'drizzle':
    case 'thunderstorm':
      return 'bg-gradient-rainy'
    case 'snow':
      return 'bg-gradient-cloudy'
    default:
      return 'bg-gradient-default'
  }
}
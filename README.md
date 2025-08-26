# Weather App

A beautiful, modern weather application built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- 🌡️ Real-time weather data from OpenWeatherMap API
- 🎨 Beautiful glassmorphism UI design
- 📱 Fully responsive (mobile-first design)
- 🌈 Dynamic background gradients based on weather conditions
- ⚡ Smooth animations and transitions with Framer Motion
- 🔄 Temperature unit toggle (°C/°F)
- 📅 5-day weather forecast
- 🔍 City search with error handling
- ⏱️ Loading states and skeleton animations

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **API**: OpenWeatherMap API

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenWeatherMap API key (free at [openweathermap.org](https://openweathermap.org/api))

### Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

**🎉 That's it! No API key setup required - the app works out-of-the-box!**

### Optional: Use Your Own API Key

If you want to use your own API key (recommended for production):

**Method 1: Replace one line of code**
- Open `lib/weather.ts`
- Replace the `DEMO_API_KEY` value on line 24 with your key

**Method 2: Use environment variable**
- Create `.env.local` file
- Add: `NEXT_PUBLIC_OPENWEATHER_API_KEY=your_key_here`
- Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)

## Project Structure

```
weather-app/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main weather app page
├── components/
│   ├── WeatherCard.tsx      # Main weather display component
│   ├── SearchBar.tsx        # City search input component
│   ├── ErrorMessage.tsx     # Error handling component
│   └── ForecastCard.tsx     # 5-day forecast component
├── lib/
│   └── weather.ts           # Weather API functions and types
├── package.json
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── README.md
```

## Key Features Explained

### Dynamic Backgrounds
The app changes its gradient background based on:
- Weather conditions (sunny, cloudy, rainy, snowy)
- Time of day (special night theme)

### Glassmorphism Design
- Semi-transparent cards with backdrop blur
- Subtle borders and shadows
- Modern, elegant appearance

### Responsive Design
- Mobile-first approach
- Adapts seamlessly to different screen sizes
- Touch-friendly interface

### Error Handling
- Network error handling
- Invalid city name handling
- API key validation
- User-friendly error messages

## API Integration

The app uses the OpenWeatherMap API for:
- Current weather data (`/weather` endpoint)
- 5-day forecast (`/forecast` endpoint)

Data includes:
- Temperature (current and feels-like)
- Weather conditions and descriptions
- Humidity and wind speed
- Weather icons

## Customization

You can easily customize:
- Color schemes in `tailwind.config.js`
- Weather icons in `WeatherCard.tsx`
- Background gradients in `globals.css`
- Animation timings in component files

## Building for Production

```bash
npm run build
npm start
```

## License

This project is open source and available under the MIT License.
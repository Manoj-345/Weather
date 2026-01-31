import React, { useEffect, useState } from "react"
import "./Weather.css"

import search_icon from "../assets/search.png"
import clear_icon from "../assets/clear.png"
import cloud_icon from "../assets/cloud.png"
import drizzle_icon from "../assets/drizzle.png"
import rain_icon from "../assets/rain.png"
import snow_icon from "../assets/snow.png"
import wind_icon from "../assets/wind.png"
import humidity_icon from "../assets/humidity.png"

const Weather = () => {

  const [city, setCity] = useState("")
  const [weatherData, setWeatherData] = useState(null)
  const [error, setError] = useState("")
  const [currentTime, setCurrentTime] = useState(new Date())

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": drizzle_icon,
    "04n": drizzle_icon,
    "09d": rain_icon,
    "09n": rain_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  }

  const search = async (cityName) => {

    if (!cityName.trim()) {
      setError("Enter city name")
      setWeatherData(null)
      return
    }

    try {
      setError("")

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${import.meta.env.VITE_APP_ID}`

      const response = await fetch(url)
      const data = await response.json()

      if (!response.ok) {
        setError(data.message)
        setWeatherData(null)
        return
      }

      const icon = allIcons[data.weather[0].icon] || clear_icon

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
        condition: data.weather[0].main,
        iconCode: data.weather[0].icon
      })

      setCity("")

    } catch {
      setError("Failed to fetch data")
      setWeatherData(null)
    }
  }

  useEffect(() => {
    search("London")
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const getTheme = () => {
    if (!weatherData) return "default"

    const isNight = weatherData.iconCode.includes("n")

    if (weatherData.condition === "Thunderstorm") return "storm"
    if (weatherData.condition === "Snow") return "snowy"
    if (weatherData.condition === "Rain" || weatherData.condition === "Drizzle")
      return isNight ? "rainy-night" : "rainy"
    if (weatherData.condition === "Clouds")
      return isNight ? "cloudy-night" : "cloudy"
    if (weatherData.condition === "Clear")
      return isNight ? "night" : "sunny"

    return "default"
  }

  return (
    <div className={`weather ${getTheme()}`}>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") search(city)
          }}
        />

        <img
          src={search_icon}
          alt=""
          onClick={() => search(city)}
        />
      </div>

      <div className="datetime">
        <p className="time">{currentTime.toLocaleTimeString()}</p>
        <p className="date">{currentTime.toDateString()}</p>
      </div>

      {error && <p className="error">{error}</p>}

      {weatherData && (
        <>
          <img src={weatherData.icon} className="weather-icon" alt="" />

          <p className="temperature">{weatherData.temperature}°C</p>
          <p className="location">{weatherData.location}</p>

          <div className="weather-data">
            <div className="col">
              <img src={humidity_icon} alt="" />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <img src={wind_icon} alt="" />
              <div>
                <p>{weatherData.windSpeed} m/s</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Weather

import React, { createContext, useContext, useState, useEffect } from 'react';
import { weatherAPI } from '../services/api';
import { useTheme } from './ThemeContext';

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const { unit } = useTheme();
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Local storage states
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem('favorites')) || [];
  });
  
  const [searchHistory, setSearchHistory] = useState(() => {
    return JSON.parse(localStorage.getItem('searchHistory')) || [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
  }, [searchHistory]);

  const addToHistory = (cityData) => {
    setSearchHistory(prev => {
      const filtered = prev.filter(item => item.name !== cityData.name);
      return [cityData, ...filtered].slice(0, 5); // Keep last 5
    });
  };

  const toggleFavorite = (cityData) => {
    setFavorites(prev => {
      const isFav = prev.some(item => item.name === cityData.name);
      if (isFav) {
        return prev.filter(item => item.name !== cityData.name);
      } else {
        return [...prev, cityData];
      }
    });
  };

  const isFavorite = (cityName) => {
    return favorites.some(item => item.name === cityName);
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const [current, forecastData] = await Promise.all([
        weatherAPI.getCurrentWeatherByCoords(lat, lon, unit),
        weatherAPI.getForecastByCoords(lat, lon, unit)
      ]);
      setCurrentWeather(current);
      setForecast(forecastData);
      
      const cityData = { name: current.name, country: current.sys.country, lat, lon };
      addToHistory(cityData);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const [current, forecastData] = await Promise.all([
        weatherAPI.getCurrentWeatherByCity(city, unit),
        weatherAPI.getForecastByCity(city, unit)
      ]);
      setCurrentWeather(current);
      setForecast(forecastData);
      
      const cityData = { name: current.name, country: current.sys.country, lat: current.coord.lat, lon: current.coord.lon };
      addToHistory(cityData);
    } catch (err) {
      setError(err.response?.data?.message || 'City not found');
    } finally {
      setLoading(false);
    }
  };

  const getUserLocation = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error(error);
          // Default to London if location access denied
          fetchWeatherByCity('London');
        }
      );
    } else {
      fetchWeatherByCity('London');
    }
  };

  // Re-fetch when unit changes
  useEffect(() => {
    if (currentWeather) {
      fetchWeatherByCoords(currentWeather.coord.lat, currentWeather.coord.lon);
    } else {
      getUserLocation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  return (
    <WeatherContext.Provider 
      value={{ 
        currentWeather, 
        forecast, 
        loading, 
        error, 
        fetchWeatherByCity,
        fetchWeatherByCoords,
        getUserLocation,
        favorites,
        toggleFavorite,
        isFavorite,
        searchHistory
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => useContext(WeatherContext);

import axios from 'axios';
import { getWmoCondition } from '../utils/weatherMapper';

// We are completely removing OpenWeatherMap and replacing it with Open-Meteo
// Open-Meteo requires NO API KEY! We will use an adapter pattern to transform 
// the response to match what the UI expects (OpenWeatherMap structure).

const METEO_BASE_URL = 'https://api.open-meteo.com/v1';
const GEO_BASE_URL = 'https://geocoding-api.open-meteo.com/v1';

export const weatherAPI = {
  // Get city coordinates and details from name
  getGeoData: async (city) => {
    const response = await axios.get(`${GEO_BASE_URL}/search`, {
      params: { name: city, count: 1, language: 'en', format: 'json' }
    });
    if (!response.data.results || response.data.results.length === 0) {
      throw new Error('City not found');
    }
    return response.data.results[0];
  },

  // Get current weather by coordinates, adapted to OpenWeather format
  getCurrentWeatherByCoords: async (lat, lon, units = 'metric', cityName = 'Unknown', countryCode = '') => {
    let finalCity = cityName;
    let finalCountry = countryCode;

    // If city is unknown (e.g. from GPS coordinates), try reverse geocoding
    if (finalCity === 'Unknown') {
      try {
        const reverseGeo = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
        if (reverseGeo.data && reverseGeo.data.address) {
          finalCity = reverseGeo.data.address.city || reverseGeo.data.address.town || reverseGeo.data.address.village || 'Unknown';
          finalCountry = reverseGeo.data.address.country_code ? reverseGeo.data.address.country_code.toUpperCase() : '';
        }
      } catch (e) {
        console.warn('Reverse geocoding failed', e);
      }
    }

    const tempUnit = units === 'metric' ? 'celsius' : 'fahrenheit';
    const speedUnit = units === 'metric' ? 'ms' : 'mph';
    
    const response = await axios.get(`${METEO_BASE_URL}/forecast`, {
      params: { 
        latitude: lat, 
        longitude: lon, 
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m',
        temperature_unit: tempUnit,
        wind_speed_unit: speedUnit,
        timezone: 'auto'
      }
    });

    const { current } = response.data;
    const condition = getWmoCondition(current.weather_code, current.is_day);

    // Adapt to OpenWeather structure
    return {
      name: finalCity,
      sys: { country: finalCountry },
      coord: { lat, lon },
      weather: [{ description: condition.desc, icon: condition.icon }],
      main: { 
        temp: current.temperature_2m, 
        feels_like: current.apparent_temperature, 
        humidity: current.relative_humidity_2m, 
        pressure: current.surface_pressure 
      },
      wind: { speed: current.wind_speed_10m },
      visibility: 10000 // Open-Meteo doesn't provide current visibility easily without hourly, defaulting
    };
  },

  // Get current weather by city name
  getCurrentWeatherByCity: async (city, units = 'metric') => {
    const geo = await weatherAPI.getGeoData(city);
    return await weatherAPI.getCurrentWeatherByCoords(geo.latitude, geo.longitude, units, geo.name, geo.country_code);
  },

  // Get 5-day/3-hour forecast by coordinates, adapted to OpenWeather format
  getForecastByCoords: async (lat, lon, units = 'metric') => {
    const tempUnit = units === 'metric' ? 'celsius' : 'fahrenheit';
    const speedUnit = units === 'metric' ? 'ms' : 'mph';

    const response = await axios.get(`${METEO_BASE_URL}/forecast`, {
      params: { 
        latitude: lat, 
        longitude: lon, 
        hourly: 'temperature_2m,relative_humidity_2m,precipitation_probability,weather_code,is_day',
        temperature_unit: tempUnit,
        wind_speed_unit: speedUnit,
        timezone: 'auto'
      }
    });

    const { hourly } = response.data;
    const list = [];

    // Open-Meteo gives hourly data for 7 days (168 hours). 
    // We sample every 3 hours for 7 days (56 items).
    for (let i = 0; i < 168; i += 3) {
      if (i >= hourly.time.length) break;
      
      const condition = getWmoCondition(hourly.weather_code[i], hourly.is_day[i]);
      
      list.push({
        dt: new Date(hourly.time[i]).getTime() / 1000,
        main: { 
          temp: hourly.temperature_2m[i], 
          humidity: hourly.relative_humidity_2m[i] 
        },
        weather: [{ icon: condition.icon, description: condition.desc }],
        pop: hourly.precipitation_probability[i] / 100
      });
    }

    return { list };
  },

  // Get 5-day/3-hour forecast by city name
  getForecastByCity: async (city, units = 'metric') => {
    const geo = await weatherAPI.getGeoData(city);
    return await weatherAPI.getForecastByCoords(geo.latitude, geo.longitude, units);
  }
};

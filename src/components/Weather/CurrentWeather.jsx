import React from 'react';
import { useWeather } from '../../context/WeatherContext';
import { useTheme } from '../../context/ThemeContext';
import { MapPin, Heart } from 'lucide-react';
import GlassCard from '../UI/GlassCard';

const CurrentWeather = () => {
  const { currentWeather, toggleFavorite, isFavorite } = useWeather();
  const { unit } = useTheme();

  if (!currentWeather) return null;

  const { name, sys, main, weather } = currentWeather;
  const tempUnit = unit === 'metric' ? '°C' : '°F';
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;
  const isFav = isFavorite(name);

  return (
    <GlassCard className="relative overflow-hidden group" delay={0.1}>
      <div className="absolute top-4 right-4 z-10">
        <button 
          onClick={() => toggleFavorite({ name, country: sys.country, lat: currentWeather.coord.lat, lon: currentWeather.coord.lon })}
          className="p-2 rounded-full bg-white/20 hover:bg-white/40 dark:bg-slate-800/40 dark:hover:bg-slate-700/60 backdrop-blur-md transition-all"
        >
          <Heart className={`w-6 h-6 transition-colors ${isFav ? 'fill-red-500 text-red-500' : 'text-slate-600 dark:text-slate-200'}`} />
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2 text-slate-600 dark:text-slate-300">
            <MapPin className="w-5 h-5 text-primary-500" />
            <h2 className="text-2xl font-bold tracking-tight">{name}, {sys.country}</h2>
          </div>
          
          <div className="text-sm font-medium text-slate-500 dark:text-slate-400 capitalize mb-6">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
          
          <div className="flex items-center justify-center md:justify-start gap-4">
            <h1 className="text-7xl md:text-8xl font-black text-slate-800 dark:text-white tracking-tighter">
              {Math.round(main.temp)}<span className="text-4xl md:text-5xl font-bold text-slate-500 dark:text-slate-400 align-top">{tempUnit}</span>
            </h1>
          </div>
          
          <p className="text-lg text-slate-600 dark:text-slate-300 mt-4 capitalize font-medium">
            {weather[0].description}
          </p>
        </div>

        <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0 animate-float">
          <div className="absolute inset-0 bg-primary-400/20 dark:bg-primary-500/10 blur-3xl rounded-full"></div>
          <img 
            src={iconUrl} 
            alt={weather[0].description} 
            className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
          />
        </div>
      </div>
    </GlassCard>
  );
};

export default CurrentWeather;

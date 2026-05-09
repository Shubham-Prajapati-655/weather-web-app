import React from 'react';
import { useWeather } from '../../context/WeatherContext';
import { useTheme } from '../../context/ThemeContext';
import { Droplets, Wind, Thermometer, Eye, Gauge, Sun } from 'lucide-react';
import GlassCard from '../UI/GlassCard';

const WeatherDetailsGrid = () => {
  const { currentWeather } = useWeather();
  const { unit } = useTheme();

  if (!currentWeather) return null;

  const { main, wind, visibility } = currentWeather;
  const speedUnit = unit === 'metric' ? 'm/s' : 'mph';

  const details = [
    {
      title: 'Feels Like',
      value: `${Math.round(main.feels_like)}°`,
      icon: Thermometer,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10'
    },
    {
      title: 'Humidity',
      value: `${main.humidity}%`,
      icon: Droplets,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10'
    },
    {
      title: 'Wind Speed',
      value: `${wind.speed} ${speedUnit}`,
      icon: Wind,
      color: 'text-teal-500',
      bg: 'bg-teal-500/10'
    },
    {
      title: 'Pressure',
      value: `${main.pressure} hPa`,
      icon: Gauge,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10'
    },
    {
      title: 'Visibility',
      value: `${(visibility / 1000).toFixed(1)} km`,
      icon: Eye,
      color: 'text-indigo-500',
      bg: 'bg-indigo-500/10'
    },
    {
      title: 'UV Index',
      value: 'Low', // UV is not in standard current weather response, placeholder
      icon: Sun,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {details.map((detail, index) => {
        const Icon = detail.icon;
        return (
          <GlassCard key={detail.title} delay={0.2 + (index * 0.05)} className="flex items-center gap-4">
            <div className={`p-3 rounded-2xl ${detail.bg} ${detail.color}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{detail.title}</p>
              <h4 className="text-lg font-bold text-slate-800 dark:text-slate-100">{detail.value}</h4>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
};

export default WeatherDetailsGrid;

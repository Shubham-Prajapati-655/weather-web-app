import React from 'react';
import { useWeather } from '../../context/WeatherContext';
import GlassCard from '../UI/GlassCard';
import { format } from 'date-fns';

const DailyForecast = () => {
  const { forecast } = useWeather();

  if (!forecast || !forecast.list) return null;

  // Group by day to get a simple 5-day forecast
  const dailyData = [];
  const addedDays = new Set();

  for (const item of forecast.list) {
    const date = new Date(item.dt * 1000);
    const dayString = format(date, 'yyyy-MM-dd');
    
    // Pick the item closest to mid-day or just the first one of the day we see
    if (!addedDays.has(dayString) && format(date, 'HH') >= '12') {
      dailyData.push(item);
      addedDays.add(dayString);
    }
    
    if (dailyData.length >= 7) break;
  }

  // Fallback if we didn't find mid-day readings
  if (dailyData.length === 0) {
    const fallbackDays = new Set();
    for (const item of forecast.list) {
        const date = new Date(item.dt * 1000);
        const dayString = format(date, 'yyyy-MM-dd');
        if (!fallbackDays.has(dayString)) {
            dailyData.push(item);
            fallbackDays.add(dayString);
        }
        if (dailyData.length >= 7) break;
    }
  }

  return (
    <GlassCard delay={0.4}>
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">7-Day Forecast</h3>
      
      <div className="flex flex-col gap-3">
        {dailyData.map((item) => {
          const date = new Date(item.dt * 1000);
          const temp = Math.round(item.main.temp);
          const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

          return (
            <div key={item.dt} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors">
              <span className="w-24 text-slate-700 dark:text-slate-300 font-medium">
                {format(date, 'EEEE')}
              </span>
              
              <div className="flex items-center gap-2 w-32">
                <img src={iconUrl} alt="weather icon" className="w-10 h-10 drop-shadow-md" />
                <span className="text-sm text-slate-500 capitalize truncate">{item.weather[0].description}</span>
              </div>
              
              <div className="w-16 text-right font-bold text-slate-800 dark:text-white text-lg">
                {temp}°
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};

export default DailyForecast;

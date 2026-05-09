import React from 'react';
import { useWeather } from '../../context/WeatherContext';
import GlassCard from '../UI/GlassCard';
import { format } from 'date-fns';

const HourlyForecast = () => {
  const { forecast } = useWeather();

  if (!forecast || !forecast.list) return null;

  // Take next 8 items (24 hours since it's 3-hour chunks)
  const hourlyData = forecast.list.slice(0, 8);

  return (
    <GlassCard className="overflow-hidden" delay={0.3}>
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Today's Forecast</h3>
      
      <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide snap-x">
        {hourlyData.map((item, index) => {
          const time = format(new Date(item.dt * 1000), 'h a');
          const temp = Math.round(item.main.temp);
          const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

          return (
            <div 
              key={item.dt} 
              className={`flex-shrink-0 flex flex-col items-center p-4 rounded-2xl snap-start min-w-[100px] transition-all
                ${index === 0 
                  ? 'bg-gradient-to-b from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30' 
                  : 'bg-slate-100/50 dark:bg-slate-800/50 hover:bg-slate-200 dark:hover:bg-slate-700'
                }
              `}
            >
              <span className={`text-sm font-medium mb-2 ${index === 0 ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                {index === 0 ? 'Now' : time}
              </span>
              
              <img src={iconUrl} alt="weather icon" className="w-12 h-12 my-2 drop-shadow-md" />
              
              <span className="text-xl font-bold">
                {temp}°
              </span>
              
              <div className="flex items-center gap-1 mt-2 text-xs opacity-80">
                <span className="text-blue-300">💧</span>
                <span>{Math.round(item.pop * 100)}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
};

export default HourlyForecast;

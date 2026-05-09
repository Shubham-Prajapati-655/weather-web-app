import React from 'react';
import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/UI/GlassCard';
import { HeartCrack, MapPin } from 'lucide-react';

const Favorites = () => {
  const { favorites, fetchWeatherByCoords } = useWeather();
  const navigate = useNavigate();

  const pageVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.05 }
  };

  const handleCityClick = (lat, lon) => {
    fetchWeatherByCoords(lat, lon);
    navigate('/');
  };

  if (favorites.length === 0) {
    return (
      <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <div className="w-24 h-24 bg-slate-200/50 dark:bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
          <HeartCrack className="w-10 h-10 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">No Favorites Yet</h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm">
          Search for a city on the dashboard and click the heart icon to save it here for quick access.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Saved Locations</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {favorites.map((city, index) => (
          <GlassCard 
            key={`${city.name}-${city.country}`} 
            delay={0.1 * index}
            className="cursor-pointer hover:ring-2 hover:ring-primary-500/50 transition-all group"
          >
            <div onClick={() => handleCityClick(city.lat, city.lon)} className="h-full flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-500" />
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-primary-500 transition-colors">
                    {city.name}
                  </h3>
                </div>
                <span className="text-sm font-medium text-slate-500 bg-slate-200/50 dark:bg-slate-700/50 px-2 py-1 rounded-lg">
                  {city.country}
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Click to view weather</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </motion.div>
  );
};

export default Favorites;

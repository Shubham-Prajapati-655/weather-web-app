import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import CurrentWeather from '../components/Weather/CurrentWeather';
import WeatherDetailsGrid from '../components/Weather/WeatherDetailsGrid';
import HourlyForecast from '../components/Weather/HourlyForecast';
import DailyForecast from '../components/Weather/DailyForecast';
import LoadingSkeleton from '../components/UI/LoadingSkeleton';

const Home = () => {
  const { loading, error, currentWeather, getUserLocation } = useWeather();

  // On initial load, try to get user location if we don't have weather
  useEffect(() => {
    if (!currentWeather && !loading && !error) {
      getUserLocation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  if (loading) {
    return (
      <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="w-full">
        <LoadingSkeleton />
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="glass-card p-8 max-w-md w-full">
          <div className="w-20 h-20 bg-red-100 dark:bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">!</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Oops!</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">{error}</p>
          <button 
            onClick={getUserLocation}
            className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-primary-500/30 w-full"
          >
            Try Current Location
          </button>
        </div>
      </motion.div>
    );
  }

  if (!currentWeather) return null;

  return (
    <motion.div 
      variants={pageVariants} 
      initial="initial" 
      animate="animate" 
      exit="exit"
      className="grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
      {/* Left Column - Current Weather & Hourly */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <CurrentWeather />
        <WeatherDetailsGrid />
        <HourlyForecast />
      </div>

      {/* Right Column - Daily Forecast */}
      <div className="flex flex-col gap-6">
        <DailyForecast />
      </div>
    </motion.div>
  );
};

export default Home;

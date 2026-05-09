import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import GlassCard from '../components/UI/GlassCard';
import { Moon, Sun, Thermometer } from 'lucide-react';

const Settings = () => {
  const { theme, toggleTheme, unit, toggleUnit } = useTheme();

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Settings</h1>
      
      <GlassCard delay={0.1} className="space-y-6">
        
        {/* Theme Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-500">
              {theme === 'dark' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Appearance</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Toggle dark mode</p>
            </div>
          </div>
          
          <button 
            onClick={toggleTheme}
            className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${theme === 'dark' ? 'bg-primary-500' : 'bg-slate-300 dark:bg-slate-600'}`}
          >
            <div className={`absolute top-1 left-1 bg-white w-6 h-6 rounded-full transition-transform duration-300 ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="w-full h-px bg-slate-200 dark:bg-slate-700/50"></div>

        {/* Unit Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-orange-500/10 text-orange-500">
              <Thermometer className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Temperature Unit</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Celsius vs Fahrenheit</p>
            </div>
          </div>
          
          <div className="flex bg-slate-200 dark:bg-slate-700 p-1 rounded-xl">
            <button 
              onClick={() => unit !== 'metric' && toggleUnit()}
              className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-colors ${unit === 'metric' ? 'bg-white dark:bg-slate-800 text-primary-500 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
            >
              °C
            </button>
            <button 
              onClick={() => unit !== 'imperial' && toggleUnit()}
              className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-colors ${unit === 'imperial' ? 'bg-white dark:bg-slate-800 text-primary-500 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
            >
              °F
            </button>
          </div>
        </div>

      </GlassCard>

      <div className="text-center mt-10">
        <p className="text-sm text-slate-500 dark:text-slate-400">WeatherFlow v1.0.0</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Data provided by OpenWeatherMap</p>
      </div>
    </motion.div>
  );
};

export default Settings;

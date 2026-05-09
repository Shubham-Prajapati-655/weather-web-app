import React, { useState } from 'react';
import { Search, MapPin, Menu, X } from 'lucide-react';
import { useWeather } from '../../context/WeatherContext';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [query, setQuery] = useState('');
  const { fetchWeatherByCity, getUserLocation } = useWeather();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchWeatherByCity(query.trim());
      setQuery('');
    }
  };

  const navLinks = [
    { name: 'Dashboard', path: '/' },
    { name: 'Forecast', path: '/forecast' },
    { name: 'Favorites', path: '/favorites' },
    { name: 'Settings', path: '/settings' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass-card border-b-0 rounded-none md:rounded-b-2xl px-4 py-3 md:px-8 mb-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary-500">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/30">
            W
          </div>
          <span className="hidden sm:block text-slate-800 dark:text-white">Weather<span className="font-light">Flow</span></span>
        </Link>

        <div className="flex-1 max-w-md mx-4">
          <form onSubmit={handleSearch} className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
            <input
              type="text"
              placeholder="Search city..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-slate-100/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-full py-2 pl-10 pr-10 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all text-sm md:text-base dark:text-white"
            />
            <button 
              type="button" 
              onClick={getUserLocation}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-500 transition-colors"
              title="Current Location"
            >
              <MapPin className="w-5 h-5" />
            </button>
          </form>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                location.pathname === link.path
                  ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

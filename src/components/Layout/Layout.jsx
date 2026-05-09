import React from 'react';
import Navbar from './Navbar';
import MobileNav from './MobileNav';
import DynamicBackground from '../UI/DynamicBackground';
import { useWeather } from '../../context/WeatherContext';

const Layout = ({ children }) => {
  const { currentWeather } = useWeather();
  const conditionCode = currentWeather?.weather[0]?.icon || '01d';

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col selection:bg-primary-500/30">
      <DynamicBackground weatherCode={conditionCode} />
      
      <div className="relative z-10 flex-1 flex flex-col pb-24 md:pb-6">
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8">
          {children}
        </main>
      </div>
      
      <MobileNav />
    </div>
  );
};

export default Layout;

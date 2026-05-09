import React from 'react';
import { motion } from 'framer-motion';

const DynamicBackground = ({ weatherCode }) => {
  // Map openweather icon codes to gradients
  const getGradient = (code) => {
    if (!code) return 'from-blue-400 to-emerald-400 dark:from-slate-800 dark:to-slate-900';
    
    if (code.includes('01')) return 'from-orange-300 to-amber-500 dark:from-slate-800 dark:to-orange-900/30'; // Clear
    if (code.includes('02') || code.includes('03') || code.includes('04')) 
      return 'from-slate-300 to-slate-500 dark:from-slate-800 dark:to-slate-900'; // Clouds
    if (code.includes('09') || code.includes('10') || code.includes('11')) 
      return 'from-blue-600 to-slate-700 dark:from-slate-900 dark:to-blue-900/40'; // Rain/Thunder
    if (code.includes('13')) return 'from-blue-100 to-slate-300 dark:from-slate-800 dark:to-slate-700'; // Snow
    if (code.includes('50')) return 'from-slate-300 to-stone-400 dark:from-slate-800 dark:to-stone-800'; // Mist

    return 'from-blue-400 to-emerald-400 dark:from-slate-800 dark:to-slate-900';
  };

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-1000">
      <div className={`absolute inset-0 bg-gradient-to-br opacity-80 dark:opacity-100 transition-all duration-1000 ${getGradient(weatherCode)}`} />
      
      {/* Decorative Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-white/20 dark:bg-primary-500/10 rounded-full blur-3xl mix-blend-overlay"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.4, 0.2],
          translateY: [0, -50, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-primary-400/20 dark:bg-blue-500/10 rounded-full blur-3xl mix-blend-overlay"
      />
    </div>
  );
};

export default DynamicBackground;

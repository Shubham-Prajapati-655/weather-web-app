import React from 'react';
import { motion } from 'framer-motion';
import { useWeather } from '../context/WeatherContext';
import GlassCard from '../components/UI/GlassCard';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

const Forecast = () => {
  const { forecast, loading } = useWeather();

  if (loading || !forecast) return null;

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  // Prepare data for the chart
  const chartData = forecast.list.slice(0, 16).map(item => ({
    time: format(new Date(item.dt * 1000), 'ha EEE'), // e.g. 3PM Mon
    temp: Math.round(item.main.temp),
    humidity: item.main.humidity
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-3 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl">
          <p className="font-semibold text-slate-800 dark:text-white mb-1">{label}</p>
          <p className="text-primary-500 font-bold">{`Temperature: ${payload[0].value}°`}</p>
          <p className="text-blue-500 font-bold">{`Humidity: ${payload[1].value}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-6">Temperature Trends</h1>
      
      <GlassCard className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorHumidity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis yAxisId="left" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area yAxisId="left" type="monotone" dataKey="temp" stroke="#14b8a6" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" />
            <Area yAxisId="right" type="monotone" dataKey="humidity" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorHumidity)" />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>
    </motion.div>
  );
};

export default Forecast;

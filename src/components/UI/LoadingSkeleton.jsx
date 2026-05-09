import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="w-full h-full flex flex-col gap-6 animate-pulse">
      <div className="glass-card h-64 w-full bg-slate-200/50 dark:bg-slate-700/50 rounded-3xl"></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card h-32 bg-slate-200/50 dark:bg-slate-700/50 rounded-2xl"></div>
        ))}
      </div>
      <div className="glass-card h-48 w-full bg-slate-200/50 dark:bg-slate-700/50 rounded-2xl mt-4"></div>
    </div>
  );
};

export default LoadingSkeleton;

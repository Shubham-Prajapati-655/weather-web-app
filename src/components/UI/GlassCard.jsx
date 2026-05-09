import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', animate = true, delay = 0 }) => {
  const content = (
    <div className={`glass-card p-5 ${className}`}>
      {children}
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {content}
    </motion.div>
  );
};

export default GlassCard;

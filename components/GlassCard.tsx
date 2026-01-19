
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`glass rounded-3xl p-6 shadow-xl transition-all duration-300 hover:shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;

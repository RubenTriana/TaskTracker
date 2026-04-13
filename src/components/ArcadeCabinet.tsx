'use client';

import React from 'react';

interface ArcadeCabinetProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  color?: 'cyan' | 'pink' | 'green' | 'yellow';
}

export default function ArcadeCabinet({ 
  title, 
  children, 
  className = '',
  color = 'cyan'
}: ArcadeCabinetProps) {
  const colorMap = {
    cyan: 'var(--neon-cyan)',
    pink: 'var(--neon-pink)',
    green: 'var(--neon-green)',
    yellow: 'var(--neon-yellow)'
  };
  
  const selectedColor = colorMap[color];

  return (
    <div className={`cabinet ${className}`} style={{ borderColor: selectedColor, boxShadow: `0 0 10px ${selectedColor}` }}>
      <div className="cabinet-header" style={{ background: selectedColor, color: '#000' }}>
        <span className="font-arcade text-[10px]">{title}</span>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-black/40"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-black/20"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-black/10"></div>
        </div>
      </div>
      <div className="cabinet-content">
        {children}
      </div>
    </div>
  );
}

'use client';

import React from 'react';

interface MacWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function MacWindow({ title, children, className = '' }: MacWindowProps) {
  return (
    <div className={`window animate-window ${className}`}>
      <div className="window-title-bar">
        <div className="window-title-panel">
          {title}
        </div>
      </div>
      <div className="window-content">
        {children}
      </div>
    </div>
  );
}

'use client';
import React from 'react';

export default function ProgressBar({ current, total }: { current: number, total: number }) {
  const percentage = Math.min(100, Math.max(0, (current / total) * 100));
  
  return (
    <div className="w-full max-w-2xl mx-auto h-4 bg-gray-200 rounded-full mb-6 overflow-hidden">
      <div 
        className="h-full bg-green-500 transition-all duration-500 ease-out rounded-full"
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
}

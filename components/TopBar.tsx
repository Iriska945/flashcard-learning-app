'use client';
import React from 'react';
import Link from 'next/link';

interface TopBarProps {
  hearts: number;
  streak: number;
  progress?: number;
  backUrl?: string;
}

import { motion } from 'framer-motion';
import { useAudio } from '@/lib/hooks/useAudio';

export default function TopBar({ hearts, streak, progress = 0, backUrl = "/" }: TopBarProps) {
  const { soundEnabled, toggleSound } = useAudio();
  
  return (
    <div className="sticky top-0 z-50 w-full max-w-2xl mx-auto p-4 flex flex-col gap-4 backdrop-blur-xl bg-white/40 border-b border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.03)]">
      <div className="flex items-center gap-4 w-full">
        <Link href={backUrl} className="text-gray-400 hover:text-gray-600 transition-colors" title="Выйти в меню">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </Link>
        
        <div className="flex-1 h-4 bg-gray-200/80 rounded-full overflow-hidden shadow-inner relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-emerald-400 rounded-full shadow-[inset_0_-2px_4px_rgba(0,0,0,0.15)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", bounce: 0.25, duration: 0.8 }}
          >
            {/* Glossy shine effect on progress bar */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent"></div>
          </motion.div>
        </div>
      </div>

      <div className="flex justify-between items-center bg-white/70 backdrop-blur-md shadow-sm p-3 rounded-2xl border border-white/50">
        <div className="flex items-center gap-5">
          <motion.div 
            className="flex items-center gap-2"
            animate={{ scale: streak > 0 ? [1, 1.1, 1] : 1 }}
            transition={{ repeat: streak > 0 ? Infinity : 0, duration: 2, ease: "easeInOut" }}
          >
            <span className="text-2xl drop-shadow-sm">🔥</span>
            <span className="font-extrabold text-orange-500 text-lg">{streak}</span>
          </motion.div>
          <div className="flex items-center gap-2">
            <span className="text-2xl drop-shadow-sm">❤️</span>
            <span className="font-extrabold text-rose-500 text-lg">{hearts}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">

          <button 
            onClick={toggleSound} 
            className={`p-2 rounded-xl transition-colors ${soundEnabled ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-400'}`}
            title="Звуковые эффекты"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {soundEnabled ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5 10v4a2 2 0 002 2h2.586l3.707 3.707A1 1 0 0015 19V5a1 1 0 00-1.707-.707L9.586 8H7a2 2 0 00-2 2z" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

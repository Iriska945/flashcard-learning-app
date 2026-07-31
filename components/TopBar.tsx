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
    <header className="sticky top-0 z-50 w-full max-w-2xl mx-auto p-4">
      <div className="flex items-center justify-between gap-4 px-6 py-3.5 bg-white/80 backdrop-blur-md border border-slate-200/80 shadow-sm rounded-2xl">
        <Link href={backUrl} className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all" title="Выйти в меню">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </Link>
        
        <div className="flex-1 max-w-xs h-3 bg-slate-100 rounded-full overflow-hidden relative border border-slate-200/50">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
          />
        </div>

        <div className="flex items-center gap-3 text-sm font-extrabold">
          <motion.div 
            className="flex items-center gap-1.5 text-amber-500 bg-amber-50 px-3 py-1 rounded-xl border border-amber-200/60"
            animate={{ scale: streak > 0 ? [1, 1.1, 1] : 1 }}
            transition={{ repeat: streak > 0 ? Infinity : 0, duration: 2, ease: "easeInOut" }}
          >
            <span>🔥</span>
            <span>{streak}</span>
          </motion.div>

          <div className="flex items-center gap-1.5 text-rose-500 bg-rose-50 px-3 py-1 rounded-xl border border-rose-200/60">
            <span>❤️</span>
            <span>{hearts}</span>
          </div>

          <button 
            onClick={toggleSound} 
            className={`p-2 rounded-xl transition-colors ${soundEnabled ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}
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
    </header>
  );
}

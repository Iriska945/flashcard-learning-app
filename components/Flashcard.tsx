'use client';
import React, { useEffect } from 'react';
import { Flashcard as FlashcardType } from '@/lib/data/cards';
import { useAudio } from '@/lib/hooks/useAudio';
import { speakPet } from '@/components/PetCompanion';

import { motion } from 'framer-motion';

interface Props {
  card: FlashcardType;
  onAnswer: (answer: string) => Promise<void>;
  isLoading: boolean;
}

export default function Flashcard({ card, onAnswer, isLoading }: Props) {
  const { playSound } = useAudio();

  useEffect(() => {
    // Speak the question when the card is shown
    speakPet(card.question);
  }, [card.id, card.question]);
  
  const handleOptionClick = (option: string) => {
    if (isLoading) return;
    playSound('/sounds/click.wav', { volume: 0.5 });
    onAnswer(option);
  };

  return (
    <motion.div 
      key={card.id}
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: -20 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      whileHover={{ y: -5 }}
      className="w-full max-w-md mx-auto mb-8 relative group perspective-1000"
    >
      <div className="flex flex-col justify-center items-center rounded-3xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-8 w-full border border-gray-100 transition-shadow duration-300 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
        <h2 className="text-xl md:text-2xl font-extrabold mb-8 text-center text-slate-800 leading-snug">{card.question}</h2>
        
        <div className="w-full flex flex-col gap-4">
          {card.options?.map((option, index) => (
            <button 
              key={index}
              onClick={() => handleOptionClick(option)}
              className="w-full p-4 text-left rounded-2xl font-bold text-slate-700 bg-white border-2 border-slate-100 shadow-[0_4px_0_rgba(226,232,240,1)] hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:translate-y-1 active:shadow-[0_0px_0_rgba(226,232,240,1)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {option}
            </button>
          ))}
          
           {!card.options && (
             <div className="relative">
               <input 
                 type="text" 
                 onKeyDown={(e) => {
                   if (e.key === 'Enter' && !isLoading) {
                     const val = e.currentTarget.value;
                     if (val.trim() === '') return;
                     e.currentTarget.value = ''; // clear immediately to prevent double enter bug
                     handleOptionClick(val);
                   }
                 }}
                 className="w-full p-4 pl-5 border-2 border-slate-200 rounded-2xl font-bold text-slate-700 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-50 disabled:bg-slate-50 transition-all"
                 placeholder="Напишите ответ и нажмите Enter..."
                 disabled={isLoading}
                 autoComplete="off"
                 id={`input-${card.id}`}
               />
               <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 text-xl">✍️</div>
             </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

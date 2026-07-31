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
      <div className="flex flex-col justify-center items-center rounded-3xl bg-white shadow-md p-8 w-full border border-slate-100 transition-shadow duration-300 hover:shadow-lg">
        <h2 className="text-xl md:text-2xl font-extrabold mb-8 text-center text-slate-800 leading-snug">{card.question}</h2>
        
        <div className="w-full flex flex-col gap-4">
          {card.options?.map((option, index) => (
            <button 
              key={index}
              onClick={() => handleOptionClick(option)}
              className="w-full p-4 text-left rounded-2xl font-bold text-slate-800 bg-slate-50/70 hover:bg-indigo-50/80 hover:text-indigo-700 border border-slate-200/80 hover:border-indigo-300 shadow-sm active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {option}
            </button>
          ))}
          
           {!card.options && (
             <div className="flex flex-col gap-4 w-full">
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
                   className="w-full p-4 pl-5 border border-slate-200/80 rounded-2xl font-bold text-slate-800 bg-slate-50/70 shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 disabled:opacity-50 disabled:bg-slate-50 transition-all"
                   placeholder="Напишите ответ..."
                   disabled={isLoading}
                   autoComplete="off"
                   id={`input-${card.id}`}
                 />
                 <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-50 text-xl">✍️</div>
               </div>
               <button
                 onClick={() => {
                   const inputEl = document.getElementById(`input-${card.id}`) as HTMLInputElement;
                   if (inputEl && inputEl.value.trim() && !isLoading) {
                     const val = inputEl.value;
                     inputEl.value = '';
                     handleOptionClick(val);
                   }
                 }}
                 disabled={isLoading}
                 className="w-full p-4 rounded-2xl font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition-all active:scale-[0.99] disabled:opacity-50"
               >
                 Отправить ответ
               </button>
             </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

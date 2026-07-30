"use client";

import { useState, useEffect, useRef } from "react";
import { initialCards, Flashcard as FlashcardType } from "@/lib/data/cards";
import Flashcard from "@/components/Flashcard";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { addProgress } from "@/lib/firebase/userService";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useAudio } from "@/lib/hooks/useAudio";

const GAME_DURATION = 60; // 60 seconds

export default function TournamentPage() {
  const { user } = useAuth();
  const { playSound } = useAudio();
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [cards, setCards] = useState<FlashcardType[]>([]);
  const [currentCard, setCurrentCard] = useState<FlashcardType | null>(null);
  
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize pool of multiple choice questions only
  useEffect(() => {
    const mcq = initialCards.filter(c => c.options && c.options.length > 0);
    setCards(mcq);
  }, []);

  const startGame = () => {
    if (cards.length === 0) return;
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setIsPlaying(true);
    setIsGameOver(false);
    nextCard();
    
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const endGame = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsPlaying(false);
    setIsGameOver(true);
    playSound('/sounds/win.mp3');
    confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
    
    // Save score as XP
    if (user && score > 0) {
      addProgress(user.uid, score, Math.floor(score / 5)).catch(console.error);
    }
  };

  const nextCard = () => {
    const randomIndex = Math.floor(Math.random() * cards.length);
    setCurrentCard(cards[randomIndex]);
  };

  const handleAnswer = async (answer: string) => {
    if (!currentCard || !isPlaying) return;
    
    const isCorrect = answer.trim().toLowerCase() === currentCard.correctAnswer.trim().toLowerCase();
    
    if (isCorrect) {
      playSound('/sounds/correct.wav', { volume: 0.5 });
      setScore(s => s + 10);
      setFeedback({ message: "+10", isCorrect: true });
    } else {
      playSound('/sounds/wrong.wav', { volume: 0.5 });
      setTimeLeft(prev => Math.max(0, prev - 3)); // -3 seconds penalty
      setFeedback({ message: "-3 сек", isCorrect: false });
    }
    
    setTimeout(() => setFeedback(null), 800);
    nextCard();
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <main className="min-h-screen bg-transparent flex flex-col items-center justify-center p-6">
      <div className="absolute top-6 left-6">
        <Link href="/" className="btn bg-white text-slate-700 shadow-sm border-none">← Назад</Link>
      </div>

      {!isPlaying && !isGameOver && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="glass max-w-md w-full p-8 rounded-3xl text-center shadow-sm border border-white/50"
        >
          <div className="text-6xl mb-6">⏱️</div>
          <h1 className="text-4xl font-black text-slate-800 mb-4">Гонка на время</h1>
          <p className="text-slate-600 font-medium mb-8">
            У вас есть {GAME_DURATION} секунд. Отвечайте как можно быстрее!<br/>
            <span className="text-emerald-600 font-bold">+10 очков Лиги</span> за правильный ответ.<br/>
            <span className="text-rose-500 font-bold">-3 секунды штраф</span> за ошибку.
          </p>
          <button onClick={startGame} className="btn w-full bg-amber-400 hover:bg-amber-500 text-amber-950 border-none font-black text-xl py-4 h-auto shadow-sm">
            СТАРТ!
          </button>
        </motion.div>
      )}

      {isPlaying && currentCard && (
        <div className="w-full max-w-xl flex flex-col items-center">
          <div className="flex justify-between w-full mb-8 px-4 items-end">
            <div className="glass px-6 py-3 rounded-2xl border border-white/50 shadow-sm flex flex-col items-center">
              <span className="text-xs font-bold text-slate-400 uppercase">Очки</span>
              <span className="text-3xl font-black text-emerald-600">{score}</span>
            </div>
            
            <motion.div 
              animate={{ scale: timeLeft <= 10 ? [1, 1.1, 1] : 1 }}
              transition={{ repeat: timeLeft <= 10 ? Infinity : 0, duration: 0.5 }}
              className={`glass px-8 py-4 rounded-3xl border border-white/50 shadow-sm flex flex-col items-center ${timeLeft <= 10 ? 'bg-rose-50 border-rose-200' : ''}`}
            >
              <span className="text-xs font-bold text-slate-400 uppercase">Время</span>
              <span className={`text-4xl font-black ${timeLeft <= 10 ? 'text-rose-600' : 'text-slate-800'}`}>
                {timeLeft}
              </span>
            </motion.div>
          </div>

          <motion.div 
            key={currentCard.id + timeLeft} // Force subtle remount animation on new card
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full relative"
          >
            <Flashcard card={currentCard} onAnswer={handleAnswer} isLoading={false} />
            
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 0, scale: 0.5 }}
                  animate={{ opacity: 1, y: -50, scale: 1.2 }}
                  exit={{ opacity: 0 }}
                  className={`absolute top-0 right-0 font-black text-3xl drop-shadow-md z-10 ${
                    feedback.isCorrect ? 'text-emerald-500' : 'text-rose-500'
                  }`}
                >
                  {feedback.message}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      {isGameOver && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="glass max-w-md w-full p-8 rounded-3xl text-center shadow-sm border border-white/50"
        >
          <div className="text-6xl mb-6">🏁</div>
          <h2 className="text-3xl font-black text-slate-800 mb-2">Время вышло!</h2>
          <p className="text-slate-500 font-medium mb-8">Вы заработали очки Лиги.</p>
          
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 mb-8 shadow-inner">
            <div className="text-sm font-bold text-emerald-600 uppercase mb-1">Итоговый счет</div>
            <div className="text-5xl font-black text-emerald-700">{score} XP</div>
          </div>
          
          <div className="flex gap-4">
            <button onClick={startGame} className="btn flex-1 bg-amber-400 hover:bg-amber-500 text-amber-950 border-none font-bold">
              Еще раз
            </button>
            <Link href="/" className="btn flex-1 bg-white text-slate-700 border-none shadow-sm">
              На главную
            </Link>
          </div>
        </motion.div>
      )}
    </main>
  );
}

"use client";

import { useState, useEffect, use } from "react";
import { initialCards, Flashcard as FlashcardType } from "@/lib/data/cards";
import Flashcard from "@/components/Flashcard";
import ProgressBar from "@/components/ProgressBar";
import TopBar from "@/components/TopBar";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { addProgress } from "@/lib/firebase/userService";
import { calculateReward } from "@/lib/game/engine";
import { calculateNextReview } from "@/lib/game/srs";
import confetti from "canvas-confetti";
import { useAudio } from "@/lib/hooks/useAudio";
import { motion } from "framer-motion";

export default function LessonPage({ params }: { params: Promise<{ subject: string; topicId: string }> }) {
  const { subject, topicId } = use(params);
  const { user, profile, refreshProfile } = useAuth();
  
  const [cards, setCards] = useState<FlashcardType[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [streak, setStreak] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  
  // Gamification states
  const [earnedXp, setEarnedXp] = useState(0);
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());

  const { playSound } = useAudio();

  useEffect(() => {
    const subjectCards = initialCards.filter((c) => c.subject === subject && c.topicId === topicId);
    setCards(subjectCards);
    setQuestionStartTime(Date.now());
  }, [subject, topicId]);


  const [hint, setHint] = useState<string | null>(null);
  const [isHintLoading, setIsHintLoading] = useState(false);

  const handleGetHint = async () => {
    setIsHintLoading(true);
    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: cards[currentIndex].question,
          correctAnswer: cards[currentIndex].correctAnswer,
          userAnswer: "Ученик просит подсказку, он еще не дал ответ.",
          isCorrect: false,
        }),
      });
      const data = await res.json();
      setHint(data.message);
    } catch (err) {
      setHint("Не удалось загрузить подсказку.");
    } finally {
      setIsHintLoading(false);
    }
  };

  const processAnswer = async (answer: string, isCorrect: boolean, serverFeedback?: string) => {
    const timeTaken = Date.now() - questionStartTime;
    const isAIQuestion = !cards[currentIndex].options;
    const currentCard = cards[currentIndex];
    
    // Determine Grade for SRS
    // 0: Incorrect (no hint), 1: Incorrect (hint)
    // 2: Correct (hint), 3: Correct (no hint)
    let grade: 0 | 1 | 2 | 3 = isCorrect ? (hint ? 2 : 3) : (hint ? 1 : 0);

    // Calculate new SRS data
    if (user && profile) {
      const currentSRSData = profile.srsData?.[currentCard.id];
      const newSRSData = calculateNextReview(grade, currentSRSData);
      newSRSData.cardId = currentCard.id;
      
      // Update in Firebase
      import("@/lib/firebase/userService").then(({ updateCardSRS }) => {
         updateCardSRS(user.uid, newSRSData).catch(console.error);
      });
      // Optionally trigger profile refresh so it stays in sync
      import("@/components/AuthProvider").then(() => refreshProfile());
    }

    if (isCorrect) {
      playSound('/sounds/correct.wav', { volume: 0.6 });
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#34D399', '#10B981', '#059669', '#FBBF24']
      });
      setFeedback({ message: serverFeedback || "Отличная работа! Верно.", isCorrect: true });
      setStreak((s) => s + 1);
      setIsLoading(true);
      
      const { xpEarned, coinsEarned } = calculateReward(true, isAIQuestion, timeTaken);
      setEarnedXp((prev) => prev + xpEarned);
      setEarnedCoins((prev) => prev + coinsEarned);

      if (user) {
        addProgress(user.uid, xpEarned, coinsEarned).catch(console.error);
      }

      // Check for lesson completion
      if (currentIndex + 1 >= cards.length) {
        setIsCompleted(true);
        if (topicId) {
          playSound('/sounds/win.mp3');
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      }

      setTimeout(() => {
        setFeedback(null);
        setIsLoading(false);
        if (currentIndex + 1 < cards.length) {
          setCurrentIndex((i) => i + 1);
          setQuestionStartTime(Date.now());
          setHint(null); // Reset hint for next card
        }
      }, 1500);
    } else {
      playSound('/sounds/wrong.wav', { volume: 0.6 });
      setFeedback({
        message: serverFeedback || "Попробуй еще раз.",
        isCorrect: false,
      });
      setHearts((h) => Math.max(0, h - 1));
      setStreak(0);
      setIsLoading(false);
    }
  };

  const handleAnswer = async (answer: string) => {
    if (isLoading) return; // Prevent double submit
    
    const currentCard = cards[currentIndex];
    setFeedback(null);
    setIsLoading(true);

    const isAIQuestion = !currentCard.options;

    // For multiple choice, simple string match
    if (!isAIQuestion) {
      const isCorrect = answer.trim().toLowerCase() === currentCard.correctAnswer.trim().toLowerCase();
      await processAnswer(answer, isCorrect);
      return;
    }

    // For open-ended questions, use AI
    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: currentCard.question,
          correctAnswer: currentCard.correctAnswer,
          userAnswer: answer,
          isCorrect: false, // Let AI decide
        }),
      });

      const data = await res.json();
      await processAnswer(answer, data.isCorrect, data.message);
    } catch (err) {
      console.error(err);
      await processAnswer(answer, false, "Ошибка связи с ИИ. Но ответ неверный.");
    }
  };

  if (!cards || cards.length === 0) return <div className="p-8">Загрузка...</div>;

  if (isCompleted || hearts === 0) {
    const success = hearts > 0;
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-transparent">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="glass p-8 rounded-3xl text-center shadow-[0_20px_60px_rgba(0,0,0,0.1)] max-w-sm w-full border border-white/40"
        >
          <motion.h2 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-black mb-6 text-slate-800"
          >
            {success ? "Урок пройден! 🎉" : "Жизни закончились 💔"}
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-3 mb-8"
          >
            <div className="bg-orange-50 text-orange-600 px-4 py-3 rounded-2xl font-extrabold border border-orange-100 shadow-sm flex items-center justify-center gap-2 text-lg">
              🔥 Стрик: {streak}
            </div>
            {success && (
              <div className="bg-emerald-50 text-emerald-600 px-4 py-3 rounded-2xl font-extrabold border border-emerald-100 flex flex-col shadow-sm">
                <span className="text-xl">⭐ +{earnedXp} XP</span>
                <span className="text-sm opacity-80 mt-1">🪙 +{earnedCoins} Монет</span>
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="flex flex-col gap-3">
            <button
              onClick={() => {
                setCurrentIndex(0);
                setHearts(3);
                setStreak(0);
                setEarnedXp(0);
                setEarnedCoins(0);
                setFeedback(null);
                setIsCompleted(false);
                setQuestionStartTime(Date.now());
              }}
              className="btn btn-success w-full"
            >
              Начать заново
            </button>
            <Link
              href={`/`}
              className="btn bg-slate-100 text-slate-700 hover:bg-slate-200 border-none w-full text-center"
            >
              Вернуться к темам
            </Link>
          </motion.div>
        </motion.div>

      </main>
    );
  }

  const progress = cards && cards.length > 0 ? (currentIndex / cards.length) * 100 : 0;

  return (
    <main className="min-h-screen bg-transparent flex flex-col">
      <TopBar hearts={hearts} streak={streak} progress={progress} backUrl={`/`} />

      <div className="flex-1 w-full max-w-xl mx-auto p-6 flex flex-col justify-center items-center">
        <div className="w-full mb-4 flex justify-between items-center px-4">
          <span className="text-gray-500 font-bold text-sm">
            Вопрос {currentIndex + 1} из {cards.length}
          </span>
          <button
            onClick={handleGetHint}
            disabled={isHintLoading || isLoading}
            className="text-sm font-bold text-teal-600 hover:text-teal-700 disabled:opacity-50 transition-colors bg-teal-50 px-3 py-1 rounded-full border border-teal-100"
          >
            {isHintLoading ? "ИИ думает..." : "✨ Подсказка от ИИ"}
          </button>
        </div>

        <motion.div 
          animate={feedback ? (feedback.isCorrect ? { scale: [1, 1.05, 1] } : { x: [-10, 10, -10, 10, 0] }) : {}}
          transition={{ duration: 0.4 }}
          className="w-full"
        >
          <Flashcard card={cards[currentIndex]} onAnswer={handleAnswer} isLoading={isLoading} />
        </motion.div>

        {hint && !feedback && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md bg-teal-50 border-l-4 border-teal-400 p-4 rounded-r-xl shadow-sm mb-4"
          >
            <p className="text-teal-900 text-sm font-medium">✨ {hint}</p>
          </motion.div>
        )}

        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`w-full max-w-md p-4 rounded-xl font-bold shadow-sm ${
              feedback.isCorrect
                ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            {feedback.message}
          </motion.div>
        )}
      </div>
    </main>
  );
}

"use client";

import { useState, useEffect } from "react";
import { initialCards, Flashcard as FlashcardType } from "@/lib/data/cards";
import Flashcard from "@/components/Flashcard";
import TopBar from "@/components/TopBar";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { addProgress, updateCardSRS } from "@/lib/firebase/userService";
import { calculateReward } from "@/lib/game/engine";
import { calculateNextReview, SRSData } from "@/lib/game/srs";

export default function ReviewPage() {
  const { user, profile, refreshProfile } = useAuth();
  
  const [cards, setCards] = useState<FlashcardType[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [streak, setStreak] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean } | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  
  // Gamification states
  const [earnedXp, setEarnedXp] = useState(0);
  const [earnedCoins, setEarnedCoins] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [hint, setHint] = useState<string | null>(null);
  const [isHintLoading, setIsHintLoading] = useState(false);

  useEffect(() => {
    if (!profile) {
      if (user === null) setIsLoading(false); // Not logged in
      return; 
    }

    const srsData = profile.srsData || {};
    const now = Date.now();
    
    // Find all due cards
    const dueCardIds = Object.values(srsData)
      .filter((srs) => srs.nextReviewDate <= now)
      .sort((a, b) => a.nextReviewDate - b.nextReviewDate) // oldest first
      .slice(0, 15) // Max 15 cards per review session
      .map((srs) => srs.cardId);

    const dueCards = initialCards.filter(c => dueCardIds.includes(c.id));
    
    setCards(dueCards);
    setQuestionStartTime(Date.now());
    setIsLoading(false);
  }, [profile, user]);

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
    
    let grade: 0 | 1 | 2 | 3 = isCorrect ? (hint ? 2 : 3) : (hint ? 1 : 0);

    if (user && profile) {
      const currentSRSData = profile.srsData?.[currentCard.id];
      const newSRSData = calculateNextReview(grade, currentSRSData);
      newSRSData.cardId = currentCard.id;
      
      updateCardSRS(user.uid, newSRSData).catch(console.error);
      refreshProfile();
    }

    if (isCorrect) {
      setFeedback({ message: serverFeedback || "Отличная работа! Верно.", isCorrect: true });
      setStreak((s) => s + 1);
      
      const { xpEarned, coinsEarned } = calculateReward(true, isAIQuestion, timeTaken);
      setEarnedXp((prev) => prev + xpEarned);
      setEarnedCoins((prev) => prev + coinsEarned);

      if (user) {
        addProgress(user.uid, xpEarned, coinsEarned).catch(console.error);
      }

      if (currentIndex + 1 >= cards.length) {
        setIsCompleted(true);
      }

      setTimeout(() => {
        setFeedback(null);
        if (currentIndex + 1 < cards.length) {
          setCurrentIndex((i) => i + 1);
          setQuestionStartTime(Date.now());
          setHint(null);
        }
      }, 1500);
    } else {
      setFeedback({
        message: serverFeedback || "Попробуй еще раз.",
        isCorrect: false,
      });
      setHearts((h) => Math.max(0, h - 1));
      setStreak(0);
    }
  };

  const handleAnswer = async (answer: string) => {
    if (feedback?.isCorrect) return; // Wait for transition
    
    const currentCard = cards[currentIndex];
    setFeedback(null);

    const isAIQuestion = !currentCard.options;

    if (!isAIQuestion) {
      const isCorrect = answer.trim().toLowerCase() === currentCard.correctAnswer.trim().toLowerCase();
      await processAnswer(answer, isCorrect);
      return;
    }

    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: currentCard.question,
          correctAnswer: currentCard.correctAnswer,
          userAnswer: answer,
          isCorrect: false,
        }),
      });

      const data = await res.json();
      await processAnswer(answer, data.isCorrect, data.message);
    } catch (err) {
      console.error(err);
      await processAnswer(answer, false, "Ошибка связи с ИИ. Но ответ неверный.");
    }
  };

  if (isLoading) return <div className="p-8 min-h-screen bg-gray-50 flex justify-center items-center font-bold text-gray-500 animate-pulse">Загрузка карточек...</div>;
  if (!user) return <div className="p-8 min-h-screen bg-gray-50 flex justify-center items-center font-bold text-gray-500">Войдите в аккаунт, чтобы использовать умное повторение.</div>;

  if (cards.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-zinc-50">
        <div className="bg-white p-8 rounded-3xl text-center shadow-lg border border-gray-100 max-w-sm w-full">
          <div className="text-6xl mb-4">✨</div>
          <h2 className="text-2xl font-black mb-4 text-gray-800">Все карточки повторены!</h2>
          <p className="text-gray-500 mb-8 font-medium">Возвращайтесь завтра или пройдите новые уроки.</p>
          <Link href={`/`} className="btn w-full bg-blue-500 text-white p-4 rounded-xl font-bold block transition-all shadow-md hover:bg-blue-600 hover:-translate-y-1">
            На главную
          </Link>
        </div>
      </main>
    );
  }

  if (isCompleted || hearts === 0) {
    const success = hearts > 0;
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-zinc-50">
        <div className="bg-white p-8 rounded-3xl text-center shadow-lg border border-gray-100 max-w-sm w-full">
          <h2 className="text-3xl font-black mb-4 text-gray-800">
            {success ? "Повторение завершено! 🧠" : "Жизни закончились 💔"}
          </h2>
          <div className="flex justify-center gap-4 mb-6">
            <div className="bg-orange-50 text-orange-600 px-4 py-2 rounded-xl font-bold border border-orange-100">
              🔥 Стрик: {streak}
            </div>
            {success && (
              <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl font-bold border border-emerald-100 flex flex-col">
                <span>⭐ +{earnedXp} XP</span>
                <span className="text-sm">🪙 +{earnedCoins} Монет</span>
              </div>
            )}
          </div>
          <Link href={`/`} className="btn w-full bg-blue-500 text-white p-4 rounded-xl font-bold block transition-all shadow-md hover:bg-blue-600 hover:-translate-y-1">
            Завершить
          </Link>
        </div>
      </main>
    );
  }

  const progress = (currentIndex / cards.length) * 100;

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <TopBar hearts={hearts} streak={streak} progress={progress} backUrl={`/`} />

      <div className="flex-1 w-full max-w-xl mx-auto p-6 flex flex-col justify-center items-center">
        <div className="w-full mb-4 flex justify-between items-center px-4">
          <span className="text-gray-500 font-bold text-sm">
            Вопрос {currentIndex + 1} из {cards.length}
          </span>
          <button
            onClick={handleGetHint}
            disabled={isHintLoading || !!feedback?.isCorrect}
            className="text-sm font-bold text-teal-600 hover:text-teal-700 disabled:opacity-50 transition-colors bg-teal-50 px-3 py-1 rounded-full border border-teal-100"
          >
            {isHintLoading ? "ИИ думает..." : "✨ Подсказка от ИИ"}
          </button>
        </div>

        <Flashcard card={cards[currentIndex]} onAnswer={handleAnswer} isLoading={!!feedback?.isCorrect} />

        {hint && !feedback && (
          <div className="w-full max-w-md bg-teal-50 border-l-4 border-teal-400 p-4 rounded-r-xl shadow-sm animate-fade-in mb-4">
            <p className="text-teal-900 text-sm font-medium">✨ {hint}</p>
          </div>
        )}

        {feedback && (
          <div
            className={`w-full max-w-md p-4 rounded-xl font-bold shadow-sm animate-fade-in ${
              feedback.isCorrect
                ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                : "bg-rose-50 text-rose-800 border border-rose-200"
            }`}
          >
            {feedback.message}
          </div>
        )}
      </div>
    </main>
  );
}

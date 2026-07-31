"use client";

import { useState, useEffect } from "react";
import { getLeaderboard, UserProfile } from "@/lib/firebase/userService";
import { useAuth } from "@/components/AuthProvider";

type League = "Бронза" | "Серебро" | "Золото";
const LEAGUES: League[] = ["Бронза", "Серебро", "Золото"];

export default function LeaderboardPage() {
  const { user, profile } = useAuth();
  const [activeLeague, setActiveLeague] = useState<League>("Бронза");
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (profile && profile.league && !users.length) {
      setActiveLeague(profile.league as League);
    }
  }, [profile]);

  useEffect(() => {
    setIsLoading(true);
    getLeaderboard(activeLeague)
      .then(setUsers)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [activeLeague]);

  const getLeagueColor = (l: League) => {
    if (l === "Золото") return "text-yellow-500 bg-yellow-50 border-yellow-200";
    if (l === "Серебро") return "text-slate-500 bg-slate-50 border-slate-200";
    return "text-amber-700 bg-amber-50 border-amber-200";
  };

  const getMedal = (index: number) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return `${index + 1}`;
  };

  return (
    <main className="min-h-screen bg-slate-50/50 flex flex-col pb-24">
      <header className="w-full max-w-2xl mx-auto flex justify-center items-center px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-sm sticky top-0 z-10">
        <h1 className="text-xl font-black text-slate-800">Рейтинг</h1>
      </header>

      <div className="flex-1 w-full max-w-2xl mx-auto p-6 flex flex-col gap-6 py-8">
        
        {/* League Selector */}
        <div className="flex justify-center p-1.5 bg-slate-200/60 rounded-2xl gap-1.5 max-w-md mx-auto w-full">
          {LEAGUES.map((l) => (
            <button
              key={l}
              onClick={() => setActiveLeague(l)}
              className={`flex-1 py-2.5 px-4 rounded-xl font-extrabold text-sm transition-all ${
                activeLeague === l
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {l} лига
            </button>
          ))}
        </div>

        {/* Leaderboard List */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 space-y-3 min-h-[400px]">
          {isLoading ? (
            <div className="flex justify-center items-center h-48 text-slate-400 font-bold animate-pulse">Загрузка рейтинга...</div>
          ) : users.length === 0 ? (
            <div className="flex justify-center items-center h-48 text-slate-400 font-bold">Пока никого нет в этой лиге. Будь первым!</div>
          ) : (
            <div className="flex flex-col space-y-3">
              {users.map((u, i) => {
                const isMe = user?.uid === u.uid;
                return (
                  <div 
                    key={u.uid} 
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${
                      isMe ? "bg-indigo-50/80 border border-indigo-100 shadow-sm" : "bg-slate-50/60 hover:bg-slate-100/80 border border-slate-200/50"
                    }`}
                  >
                    <div className={`w-8 font-black text-center ${i < 3 ? "text-2xl" : "text-base text-slate-400"}`}>
                      {getMedal(i)}
                    </div>
                    
                    <img src={u.currentAvatar} alt="avatar" className="w-11 h-11 rounded-full border-2 border-white shadow-sm object-cover bg-slate-100" />
                    
                    <div className="flex-1">
                      <div className="font-bold text-slate-800">{u.displayName || "Ученик"} {isMe && <span className="text-indigo-600 text-xs ml-1 font-semibold">(Вы)</span>}</div>
                      <div className="text-xs text-slate-500 font-medium">Стрик: {u.streakCount || 0} 🔥</div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-black text-indigo-600">{u.weeklyXP || 0} XP</div>
                      <div className="text-xs text-slate-400 font-medium">за неделю</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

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
    <main className="min-h-screen flex flex-col">
      <header className="w-full max-w-2xl mx-auto flex justify-center items-center p-4 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <h1 className="text-xl font-black text-gray-800">Рейтинг</h1>
      </header>

      <div className="flex-1 w-full max-w-2xl mx-auto p-6 flex flex-col gap-6 py-8">
        
        {/* League Selector */}
        <div className="flex justify-center gap-2">
          {LEAGUES.map((l) => (
            <button
              key={l}
              onClick={() => setActiveLeague(l)}
              className={`px-4 py-2 rounded-xl font-bold transition-all border-2 ${
                activeLeague === l
                  ? getLeagueColor(l) + " shadow-sm"
                  : "bg-white text-gray-400 border-gray-100 hover:bg-gray-50"
              }`}
            >
              {l} лига
            </button>
          ))}
        </div>

        {/* Leaderboard List */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-2 min-h-[400px]">
          {isLoading ? (
            <div className="flex justify-center items-center h-48 text-gray-400 font-bold animate-pulse">Загрузка рейтинга...</div>
          ) : users.length === 0 ? (
            <div className="flex justify-center items-center h-48 text-gray-400 font-bold">Пока никого нет в этой лиге. Будь первым!</div>
          ) : (
            <div className="flex flex-col gap-2">
              {users.map((u, i) => {
                const isMe = user?.uid === u.uid;
                return (
                  <div 
                    key={u.uid} 
                    className={`flex items-center gap-4 p-4 rounded-2xl transition-colors ${
                      isMe ? "bg-blue-50 border border-blue-100" : "hover:bg-gray-50 border border-transparent"
                    }`}
                  >
                    <div className={`w-8 font-black text-center ${i < 3 ? "text-2xl" : "text-lg text-gray-400"}`}>
                      {getMedal(i)}
                    </div>
                    
                    <img src={u.currentAvatar} alt="avatar" className="w-12 h-12 rounded-full border-2 border-gray-200 bg-white object-cover" />
                    
                    <div className="flex-1">
                      <div className="font-bold text-gray-800">{u.displayName || "Ученик"} {isMe && <span className="text-blue-500 text-xs ml-1">(Вы)</span>}</div>
                      <div className="text-xs text-gray-500 font-medium">Стрик: {u.streakCount || 0} 🔥</div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-black text-blue-500">{u.weeklyXP || 0} XP</div>
                      <div className="text-xs text-gray-400 font-medium">за неделю</div>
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

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { getUserProfile, checkAndUnlockAchievements, UserProfile, getLeaderboard } from "@/lib/firebase/userService";
import { ACHIEVEMENTS } from "@/lib/game/achievements";
import { AvatarStore } from "@/components/AvatarStore";
import { getXPForNextLevel, calculateLevel } from "@/lib/game/engine";
import { auth } from "@/lib/firebase/config";
import { motion } from "framer-motion";

export default function Profile() {
  const { user, loading } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [leaderboard, setLeaderboard] = useState<UserProfile[]>([]);
  const router = useRouter();

  const loadProfile = async () => {
    if (user) {
      try {
        let data = await getUserProfile(user.uid, user.email, user.displayName);
        const unlocked = await checkAndUnlockAchievements(user.uid);
        if (unlocked.length > 0) {
          data.achievements = [...(data.achievements || []), ...unlocked];
        }
        setProfile(data);
        
        // Fetch Leaderboard for current league
        const leaders = await getLeaderboard(data.league || "Бронза", 10);
        setLeaderboard(leaders);
      } catch (err) {
        console.error("Error loading profile", err);
      }
    }
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    } else if (user) {
      loadProfile();
    }
  }, [user, loading, router]);

  const handleLogout = () => {
    auth.signOut();
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center text-gray-800">
        <div className="text-xl font-bold text-blue-500 animate-pulse">Загрузка профиля...</div>
      </div>
    );
  }

  const currentLevel = calculateLevel(profile.totalXP);
  const nextLevelXP = getXPForNextLevel(currentLevel);
  const prevLevelXP = getXPForNextLevel(currentLevel - 1);
  const progressPercent = Math.max(0, Math.min(100, ((profile.totalXP - prevLevelXP) / (nextLevelXP - prevLevelXP)) * 100));

  return (
    <main className="min-h-screen bg-slate-50/50 flex flex-col items-center pb-24">
      <header className="w-full max-w-4xl flex justify-between items-center px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-sm sticky top-0 z-10">
        <h1 className="text-xl font-black text-slate-800">Личный кабинет</h1>
        <button onClick={handleLogout} className="text-rose-500 hover:text-rose-600 font-bold text-sm transition-colors">
          Выйти
        </button>
      </header>
      
      <div className="w-full max-w-4xl p-6 flex flex-col gap-6 py-8">
        
        {/* Profile Card */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="relative">
            <img 
              src={profile.currentAvatar} 
              alt="Avatar" 
              className="w-32 h-32 rounded-full border-4 border-indigo-100 shadow-sm object-cover bg-slate-50" 
            />
          </div>
          
          <div className="flex-1 text-center md:text-left w-full">
            <h2 className="text-3xl font-black text-slate-800">{profile.displayName || "Ученик"}</h2>
            <p className="text-slate-500 font-medium mt-1">{profile.email}</p>
            
            {/* Level Bar */}
            <div className="mt-6 bg-slate-50/80 rounded-2xl p-4 border border-slate-200/80">
              <div className="flex justify-between items-end mb-2">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Уровень</span>
                  <span className="ml-2 text-2xl font-black text-indigo-600">{currentLevel}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-amber-500">🪙 {profile.coins} монет</span>
                </div>
              </div>
              
              <div className="w-full bg-slate-200/80 rounded-full h-3.5 overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
                <span>{profile.totalXP} XP</span>
                <span>{nextLevelXP} XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Leaderboard Section */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <span>🏆</span> Топ игроков: {profile.league}
            </h3>
            <div className="text-sm text-slate-500 font-medium">Обновляется еженедельно</div>
          </div>
          
          <div className="flex flex-col gap-3">
            {leaderboard.length === 0 ? (
              <div className="text-slate-400 text-center py-4 font-semibold">Здесь пока пусто. Станьте первым!</div>
            ) : (
              leaderboard.map((u, i) => (
                <div key={u.uid} className={`flex items-center justify-between p-4 rounded-2xl border ${u.uid === user?.uid ? 'bg-indigo-50/80 border-indigo-100 shadow-sm' : 'bg-slate-50/70 border-slate-200/60'}`}>
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${i === 0 ? 'bg-amber-100 text-amber-700' : i === 1 ? 'bg-slate-200 text-slate-600' : i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-transparent text-slate-400'}`}>
                      {i + 1}
                    </div>
                    <img src={u.currentAvatar} alt="avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover" />
                    <div className="font-bold text-slate-700">{u.displayName || "Ученик"} {u.uid === user?.uid && "(Вы)"}</div>
                  </div>
                  <div className="font-black text-emerald-600">{u.weeklyXP || 0} XP</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span>🏆</span> Мои Достижения
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {ACHIEVEMENTS.map(a => {
              const isUnlocked = profile.achievements?.includes(a.id);
              return (
                <div key={a.id} className={`p-5 rounded-2xl border flex flex-col items-center text-center transition-all ${isUnlocked ? 'border-amber-200/80 bg-amber-50/50 shadow-sm' : 'border-slate-200/60 bg-slate-50/70 opacity-60 hover:opacity-100 cursor-help'}`}>
                  <div className="text-4xl mb-2">{a.icon}</div>
                  <div className="font-bold text-sm text-slate-800">{a.title}</div>
                  <div className="text-xs text-slate-500 mt-1">{a.description}</div>
                  {!isUnlocked && <div className="text-xs font-bold text-slate-400 mt-2">🔒 Закрыто</div>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Pet Store CTA Banner */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-md border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-black mb-2 flex items-center gap-2 text-white">
              <span>🐾</span> Зоомагазин
            </h3>
            <p className="text-slate-300 font-medium max-w-md text-sm md:text-base leading-relaxed">
              Потратьте монеты на верного компаньона, который будет сидеть с вами во время уроков!
            </p>
          </div>
          <Link href="/shop" className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-2xl font-bold whitespace-nowrap shadow-md transition-all active:scale-[0.98]">
            Выбрать питомца
          </Link>
        </div>

        {/* Store */}
        <AvatarStore profile={profile} onUpdate={loadProfile} />

      </div>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "./AuthProvider";
import { getUserProfile, UserProfile } from "@/lib/firebase/userService";
import { auth } from "@/lib/firebase/config";
import { calculateLevel } from "@/lib/game/engine";

export default function Auth() {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return <div className="text-gray-400 animate-pulse text-sm">Загрузка...</div>;
  }

  if (user && profile) {
    const level = calculateLevel(profile.totalXP);
    
    return (
      <div className="flex items-center gap-3">
        {profile.streakCount !== undefined && profile.streakCount > 0 && (
          <div className="flex items-center gap-1.5 bg-orange-100 text-orange-600 px-3 py-1.5 rounded-xl font-bold border border-orange-200 shadow-sm" title="Ударный режим (дней подряд)">
            <span className="text-lg">🔥</span>
            <span>{profile.streakCount}</span>
          </div>
        )}
        <div className="flex items-center gap-1.5 bg-yellow-50 text-yellow-600 px-3 py-1.5 rounded-xl font-bold border border-yellow-200 shadow-sm" title="Монеты">
          <span className="text-lg">🪙</span>
          <span>{profile.coins || 0}</span>
        </div>
      </div>
    );
  }

  return (
    <Link href="/login" className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:border-b-0 border-b-4 border-blue-700">
      Войти
    </Link>
  );
}

"use client";

import { useState } from "react";
import { UserProfile, buyAvatar, equipAvatar } from "@/lib/firebase/userService";

const AVATAR_OPTIONS = [
  { url: "/avatars/1.png", cost: 0, name: "Сова" },
  { url: "/avatars/2.png", cost: 50, name: "Добробот" },
  { url: "/avatars/3.png", cost: 100, name: "Космонавт" },
  { url: "/avatars/4.png", cost: 150, name: "Кот-учёный" },
  { url: "/avatars/5.png", cost: 200, name: "Рыцарь" },
  { url: "/avatars/6.png", cost: 250, name: "Маг" },
  { url: "/avatars/7.png", cost: 300, name: "Ниндзя" },
  { url: "/avatars/8.png", cost: 400, name: "Искатель" },
  { url: "/avatars/9.png", cost: 500, name: "Киборг" },
  { url: "/avatars/10.png", cost: 1000, name: "Книга Знаний" },
];

export function AvatarStore({ profile, onUpdate }: { profile: UserProfile, onUpdate: () => void }) {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleBuyOrEquip = async (option: typeof AVATAR_OPTIONS[0]) => {
    setError("");
    setLoadingId(option.url);
    try {
      if (profile.unlockedAvatars.includes(option.url)) {
        // Equip
        await equipAvatar(profile.uid, option.url);
      } else {
        // Buy
        await buyAvatar(profile.uid, option.url, option.cost);
      }
      onUpdate();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
      <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <span>🏪</span> Магазин Аватаров
      </h3>
      
      {error && <div className="text-rose-500 text-sm mb-4 font-semibold">{error}</div>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
        {AVATAR_OPTIONS.map((opt) => {
          const isUnlocked = profile.unlockedAvatars.includes(opt.url);
          const isEquipped = profile.currentAvatar === opt.url;
          const canAfford = profile.coins >= opt.cost;
          const isLoading = loadingId === opt.url;

          return (
            <div 
              key={opt.url} 
              className={`flex flex-col items-center p-4 rounded-2xl border transition-all ${
                isEquipped ? "border-indigo-500/80 bg-indigo-50/80 ring-2 ring-indigo-100 shadow-sm" : "border-slate-200/60 bg-slate-50/70"
              }`}
            >
              <img src={opt.url} alt={opt.name} className="w-16 h-16 rounded-full bg-white border border-slate-200/60 mb-3 shadow-sm object-cover" />
              <div className="text-xs font-bold text-slate-700 mb-3 text-center">{opt.name}</div>
              
              <button
                disabled={isLoading || (!isUnlocked && !canAfford) || isEquipped}
                onClick={() => handleBuyOrEquip(opt)}
                className={`w-full py-2 px-3 rounded-xl text-xs font-extrabold transition-all ${
                  isEquipped 
                    ? "bg-indigo-600 text-white cursor-default shadow-sm"
                    : isUnlocked
                    ? "bg-slate-200 hover:bg-slate-300 text-slate-700"
                    : canAfford
                    ? "bg-amber-500 hover:bg-amber-400 text-white shadow-sm active:scale-[0.98]"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                }`}
              >
                {isLoading ? "..." : isEquipped ? "Выбран" : isUnlocked ? "Надеть" : `🪙 ${opt.cost}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

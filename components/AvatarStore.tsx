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
    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span>🏪</span> Магазин Аватаров
      </h3>
      
      {error && <div className="text-red-500 text-sm mb-4">{error}</div>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {AVATAR_OPTIONS.map((opt) => {
          const isUnlocked = profile.unlockedAvatars.includes(opt.url);
          const isEquipped = profile.currentAvatar === opt.url;
          const canAfford = profile.coins >= opt.cost;
          const isLoading = loadingId === opt.url;

          return (
            <div 
              key={opt.url} 
              className={`flex flex-col items-center p-4 rounded-xl border ${
                isEquipped ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white"
              }`}
            >
              <img src={opt.url} alt={opt.name} className="w-16 h-16 rounded-full bg-gray-100 mb-3" />
              <div className="text-sm font-medium text-gray-600 mb-2">{opt.name}</div>
              
              <button
                disabled={isLoading || (!isUnlocked && !canAfford) || isEquipped}
                onClick={() => handleBuyOrEquip(opt)}
                className={`w-full py-1.5 px-3 rounded-lg text-sm font-bold transition-all ${
                  isEquipped 
                    ? "bg-blue-100 text-blue-600 cursor-default"
                    : isUnlocked
                    ? "bg-gray-200 hover:bg-gray-300 text-gray-700"
                    : canAfford
                    ? "bg-yellow-100 text-yellow-600 hover:bg-yellow-200"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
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

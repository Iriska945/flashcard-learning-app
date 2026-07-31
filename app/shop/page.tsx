"use client";

import { useAuth } from "@/components/AuthProvider";
import { useState, useEffect } from "react";
import Link from "next/link";
import { buyPet, equipPet } from "@/lib/firebase/userService";
import { motion } from "framer-motion";

const AVAILABLE_PETS = [
  { id: "/models/RobotExpressive.glb", name: "Робот-помощник", price: 0, emoji: "🤖" },
  { id: "/models/farmer.glb", name: "Фермер", price: 50, emoji: "🧑‍🌾" },
  { id: "/models/ivory_elegance.glb", name: "Элегантность", price: 100, emoji: "🤍" },
  { id: "/models/cute_humanoid.glb", name: "Милашка", price: 150, emoji: "👶" },
];

export default function ShopPage() {
  const { user, profile, refreshProfile } = useAuth();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  // Свежий фетч при заходе в магазин
  useEffect(() => {
    refreshProfile();
  }, []);

  if (!user || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent">
        <p>Загрузка профиля...</p>
      </div>
    );
  }

  const handleBuy = async (petId: string, price: number) => {
    try {
      setLoadingId(petId);
      await buyPet(user.uid, petId, price);
      await refreshProfile();
    } catch (err: any) {
      alert(err.message || "Ошибка при покупке");
    } finally {
      setLoadingId(null);
    }
  };

  const handleEquip = async (petId: string | null) => {
    try {
      setLoadingId(petId || "none");
      await equipPet(user.uid, petId);
      await refreshProfile();
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50/50 p-6 pb-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link href="/profile" className="bg-white text-slate-700 border border-slate-200/80 shadow-sm hover:bg-slate-50 px-5 py-2.5 rounded-2xl font-bold transition-all text-sm">
            ← В профиль
          </Link>
          <div className="bg-amber-50 text-amber-600 border border-amber-200/80 px-4 py-2 rounded-2xl font-extrabold flex items-center gap-2 shadow-sm text-sm">
            <span>🪙</span>
            <span>{profile.coins} Монет</span>
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-black text-slate-800 mb-2">Зоомагазин 🐾</h1>
          <p className="text-slate-500 font-medium">Потратьте монеты на компаньона, который будет помогать вам учиться!</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Кнопка убрать питомца */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-white rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md border border-slate-100 transition-all"
          >
            <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center text-3xl mb-4 shadow-inner">
              ❌
            </div>
            <h3 className="font-bold text-slate-800 mb-4 text-sm md:text-base">Без питомца</h3>
            <button
              onClick={() => handleEquip(null)}
              disabled={profile.currentPet === null || loadingId === "none"}
              className={`w-full py-2.5 rounded-xl font-extrabold text-sm transition-all ${
                profile.currentPet === null
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200/80"
              }`}
            >
              {profile.currentPet === null ? "Выбрано" : "Убрать"}
            </button>
          </motion.div>

          {AVAILABLE_PETS.map((pet) => {
            const isOwned = profile.unlockedPets?.includes(pet.id);
            const isEquipped = profile.currentPet === pet.id;
            const canAfford = profile.coins >= pet.price;
            const isLoading = loadingId === pet.id;

            return (
              <motion.div
                key={pet.id}
                whileHover={{ y: -4 }}
                className={`bg-white rounded-3xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md border transition-all ${
                  isEquipped ? "border-emerald-500/80 ring-2 ring-emerald-100" : "border-slate-100"
                }`}
              >
                <div className="relative w-20 h-20 mb-4 flex items-center justify-center bg-slate-50/80 rounded-full shadow-inner text-5xl">
                  {pet.emoji}
                  {!isOwned && (
                    <div className="absolute -top-1 -right-1 bg-white px-2 py-1 rounded-lg text-xs font-bold shadow-sm border border-slate-200/80 flex items-center gap-1 z-10 text-slate-700">
                      🪙 {pet.price}
                    </div>
                  )}
                </div>

                <h3 className="font-bold text-slate-800 mb-4 text-sm md:text-base">{pet.name}</h3>

                {isOwned ? (
                  <button
                    onClick={() => handleEquip(pet.id)}
                    disabled={isEquipped || isLoading}
                    className={`w-full py-2.5 rounded-xl font-extrabold text-sm transition-all ${
                      isEquipped
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                        : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border border-indigo-100 active:scale-[0.98]"
                    }`}
                  >
                    {isEquipped ? "Выбран" : "Выбрать"}
                  </button>
                ) : (
                  <button
                    onClick={() => handleBuy(pet.id, pet.price)}
                    disabled={!canAfford || isLoading}
                    className={`w-full py-2.5 rounded-xl font-extrabold text-sm transition-all ${
                      canAfford
                        ? "bg-amber-500 hover:bg-amber-400 text-white shadow-sm active:scale-[0.98]"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    {isLoading ? "..." : "Купить"}
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

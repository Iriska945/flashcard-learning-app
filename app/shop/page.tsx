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
    <main className="min-h-screen bg-transparent p-6 pb-24">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link href="/profile" className="btn bg-white text-slate-700 border-none shadow-sm hover:bg-slate-50">
            ← В профиль
          </Link>
          <div className="bg-amber-100 text-amber-700 px-4 py-2 rounded-2xl font-bold flex items-center gap-2 shadow-sm">
            <span>🪙</span>
            <span>{profile.coins} Монет</span>
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-slate-800 mb-2">Зоомагазин 🐾</h1>
          <p className="text-slate-600">Потратьте монеты на компаньона, который будет помогать вам учиться!</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Кнопка убрать питомца */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass rounded-3xl p-6 flex flex-col items-center justify-center text-center shadow-sm border border-white/50"
          >
            <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-4xl mb-4 shadow-inner">
              ❌
            </div>
            <h3 className="font-bold text-slate-800 mb-4">Без питомца</h3>
            <button
              onClick={() => handleEquip(null)}
              disabled={profile.currentPet === null || loadingId === "none"}
              className={`w-full py-2 rounded-xl font-bold transition-all ${
                profile.currentPet === null
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300"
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
                whileHover={{ y: -5 }}
                className={`glass rounded-3xl p-6 flex flex-col items-center text-center shadow-sm border transition-all ${
                  isEquipped ? "border-emerald-400 ring-2 ring-emerald-200" : "border-white/50"
                }`}
              >
                <div className="relative w-24 h-24 mb-4 flex items-center justify-center bg-slate-100 rounded-full shadow-inner text-6xl">
                  {pet.emoji}
                  {!isOwned && (
                    <div className="absolute -top-1 -right-1 bg-white px-2 py-1 rounded-lg text-sm font-bold shadow-sm border border-slate-100 flex items-center gap-1 z-10">
                      🪙 {pet.price}
                    </div>
                  )}
                </div>

                <h3 className="font-bold text-slate-800 mb-4">{pet.name}</h3>

                {isOwned ? (
                  <button
                    onClick={() => handleEquip(pet.id)}
                    disabled={isEquipped || isLoading}
                    className={`w-full py-2 rounded-xl font-bold transition-all ${
                      isEquipped
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200 active:scale-95"
                    }`}
                  >
                    {isEquipped ? "Выбран" : "Выбрать"}
                  </button>
                ) : (
                  <button
                    onClick={() => handleBuy(pet.id, pet.price)}
                    disabled={!canAfford || isLoading}
                    className={`w-full py-2 rounded-xl font-bold transition-all ${
                      canAfford
                        ? "bg-amber-400 text-amber-900 hover:bg-amber-500 active:scale-95 shadow-sm"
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

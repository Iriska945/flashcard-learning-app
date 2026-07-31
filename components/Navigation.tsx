"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const NAV_ITEMS = [
    { name: "Путь", path: "/", icon: "🗺️" },
    { name: "Рейтинг", path: "/leaderboard", icon: "🏆" },
    { name: "Повторение", path: "/review", icon: "🧠" },
    { name: "Профиль", path: "/profile", icon: "👤" },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200/80 shadow-md z-50 pb-[env(safe-area-inset-bottom)]">
        <div className="flex justify-around items-center h-20 py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.path} 
                href={item.path}
                className={`flex flex-col items-center justify-center w-full h-full py-1 space-y-1 transition-all ${isActive ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <div className={`text-2xl ${isActive ? 'scale-110' : 'grayscale opacity-75'} transition-all`}>{item.icon}</div>
                <span className={`text-xs font-semibold ${isActive ? 'text-indigo-600 font-bold' : 'text-slate-500'}`}>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Desktop Side Navigation */}
      <nav className="hidden md:flex flex-col fixed top-0 left-0 h-screen w-64 bg-white border-r border-slate-200/80 z-50 p-6">
        <div className="mb-8 p-2">
          <h1 className="text-2xl font-black text-indigo-600 tracking-tight">Learn<span className="text-slate-800">Path</span></h1>
        </div>
        <div className="flex flex-col gap-2.5">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.path} 
                href={item.path}
                className={`flex items-center gap-4 px-4 py-3 rounded-2xl text-base transition-all ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-600 font-bold border border-indigo-100 shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50 border border-transparent hover:border-slate-200'
                }`}
              >
                <div className={`text-2xl ${isActive ? '' : 'grayscale opacity-75'}`}>{item.icon}</div>
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  );
}

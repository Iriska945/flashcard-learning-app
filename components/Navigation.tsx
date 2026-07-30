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
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_10px_rgba(0,0,0,0.02)] z-50 pb-[env(safe-area-inset-bottom)]">
        <div className="flex justify-around items-center h-16">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.path} 
                href={item.path}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive ? 'text-blue-500' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <div className={`text-2xl ${isActive ? 'scale-110 drop-shadow-sm' : 'grayscale opacity-80'} transition-all`}>{item.icon}</div>
                <span className={`text-[10px] font-bold ${isActive ? 'text-blue-500' : 'text-gray-400'}`}>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Desktop Side Navigation */}
      <nav className="hidden md:flex flex-col fixed top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 z-50 p-4">
        <div className="mb-8 p-4">
          <h1 className="text-2xl font-black text-blue-500 tracking-tight">Learn<span className="text-gray-800">Path</span></h1>
        </div>
        <div className="flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.path} 
                href={item.path}
                className={`flex items-center gap-4 px-4 py-3 rounded-2xl font-bold text-lg transition-all ${
                  isActive 
                    ? 'bg-blue-50 text-blue-500 border-2 border-blue-100 shadow-sm' 
                    : 'text-gray-500 hover:bg-gray-50 border-2 border-transparent hover:border-gray-200'
                }`}
              >
                <div className={`text-2xl ${isActive ? '' : 'grayscale opacity-80'}`}>{item.icon}</div>
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  );
}

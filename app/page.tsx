import Link from 'next/link';
import Auth from '@/components/Auth';

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent flex flex-col items-center">
      <header className="w-full max-w-2xl flex justify-between items-center p-4 bg-white/50 backdrop-blur-xl border-b border-white/20 shadow-sm sticky top-0 z-10">
        <h1 className="text-2xl font-black text-blue-500 tracking-tight">Learn<span className="text-gray-800">Path</span></h1>
        <Auth />
      </header>
      
      <div className="flex-1 w-full max-w-2xl p-6 flex flex-col items-center gap-8 py-12">
        <Link href="/tournament" className="w-full block transform transition-transform hover:scale-105 active:scale-95">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-8 rounded-3xl shadow-[0_10px_30px_rgba(245,158,11,0.3)] border-b-8 border-orange-600 text-white flex justify-between items-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-black mb-2 flex items-center gap-2">
                <span>⏱️</span> Гонка на время
              </h2>
              <p className="font-bold opacity-90 max-w-[200px]">Ответь на максимум вопросов за 60 секунд и заработай очки Лиги!</p>
            </div>
            <div className="text-8xl absolute -right-4 -bottom-4 opacity-50 transform rotate-12">🏆</div>
          </div>
        </Link>

        <h2 className="text-3xl font-extrabold text-slate-800 text-center mt-4">Твой путь</h2>
        
        {/* Map UI */}
        <div className="w-full relative flex flex-col items-center gap-12 mt-8">
          {/* Path line connecting nodes */}
          <div className="absolute top-0 bottom-0 w-3 bg-gray-200 rounded-full -z-10" />
          
          <Link href="/lesson/physics" className="relative group">
            <div className="w-24 h-24 rounded-full bg-blue-500 border-b-8 border-blue-700 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:translate-y-1 group-hover:border-b-4 transition-all group-hover:bg-blue-400 cursor-pointer">
              Физика
            </div>
            <div className="absolute -right-28 top-8 bg-white py-1.5 px-3 rounded-xl shadow-md border border-gray-100 font-bold text-sm text-gray-600 flex items-center gap-2">
              <span className="text-yellow-500 text-lg">⭐</span> Уровень 1
            </div>
          </Link>
          
          <Link href="/lesson/algebra" className="relative -ml-24 group">
            <div className="w-24 h-24 rounded-full bg-green-500 border-b-8 border-green-700 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:translate-y-1 group-hover:border-b-4 transition-all group-hover:bg-green-400 cursor-pointer">
              Алгебра
            </div>
             <div className="absolute -left-28 top-8 bg-white py-1.5 px-3 rounded-xl shadow-md border border-gray-100 font-bold text-sm text-gray-600 flex items-center gap-2">
              <span className="text-yellow-500 text-lg">⭐</span> Уровень 1
            </div>
          </Link>

          <div className="relative ml-24 opacity-50 cursor-not-allowed">
            <div className="w-24 h-24 rounded-full bg-gray-300 border-b-8 border-gray-400 flex items-center justify-center text-gray-500 font-bold text-lg shadow-md">
              Химия
            </div>
             <div className="absolute -right-24 top-8 py-1.5 px-3 font-bold text-sm text-gray-400 flex items-center gap-2">
              🔒 Закрыто
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

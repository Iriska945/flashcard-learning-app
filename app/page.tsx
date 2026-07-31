import Link from 'next/link';
import Auth from '@/components/Auth';

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent flex flex-col items-center">
      <header className="w-full max-w-2xl flex justify-between items-center px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-sm sticky top-0 z-10">
        <h1 className="text-2xl font-black text-indigo-600 tracking-tight">Learn<span className="text-slate-800">Path</span></h1>
        <Auth />
      </header>
      
      <div className="flex-1 w-full max-w-2xl p-6 flex flex-col items-center gap-8 py-10">
        <Link href="/tournament" className="w-full block transform transition-transform hover:scale-[1.02] active:scale-[0.98]">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-8 rounded-3xl shadow-md border border-amber-400/40 text-white flex justify-between items-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-black mb-2 flex items-center gap-2">
                <span>⏱️</span> Гонка на время
              </h2>
              <p className="font-bold opacity-95 max-w-[220px] text-sm md:text-base leading-relaxed">Ответь на максимум вопросов за 60 секунд и заработай очки Лиги!</p>
            </div>
            <div className="text-8xl absolute -right-4 -bottom-4 opacity-40 transform rotate-12 select-none">🏆</div>
          </div>
        </Link>

        <h2 className="text-2xl font-extrabold text-slate-800 text-center mt-2">Твой путь</h2>
        
        {/* Map UI */}
        <div className="w-full max-w-md relative flex flex-col items-center gap-10 mt-4 px-8">
          {/* Path line connecting nodes */}
          <div className="absolute top-4 bottom-4 w-2 bg-slate-200 rounded-full -z-10" />
          
          {/* Node 1: Physics */}
          <div className="w-full flex items-center justify-center relative">
            <Link href="/lesson/physics" className="flex items-center justify-center group relative">
              <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white font-extrabold text-base shadow-md group-hover:bg-indigo-500 group-hover:scale-105 transition-all cursor-pointer border-4 border-indigo-100">
                Физика
              </div>
              <div className="absolute left-full ml-4 whitespace-nowrap bg-white py-1.5 px-3 rounded-xl shadow-sm border border-slate-200/80 text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <span className="text-amber-500 text-sm">⭐</span> Уровень 1
              </div>
            </Link>
          </div>
          
          {/* Node 2: Algebra */}
          <div className="w-full flex items-center justify-center relative">
            <Link href="/lesson/algebra" className="flex items-center justify-center group relative">
              <div className="w-20 h-20 rounded-full bg-emerald-600 flex items-center justify-center text-white font-extrabold text-base shadow-md group-hover:bg-emerald-500 group-hover:scale-105 transition-all cursor-pointer border-4 border-emerald-100">
                Алгебра
              </div>
              <div className="absolute right-full mr-4 whitespace-nowrap bg-white py-1.5 px-3 rounded-xl shadow-sm border border-slate-200/80 text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <span className="text-amber-500 text-sm">⭐</span> Уровень 1
              </div>
            </Link>
          </div>

          {/* Node 3: Chemistry */}
          <div className="w-full flex items-center justify-center relative">
            <div className="flex items-center justify-center group relative opacity-60 cursor-not-allowed">
              <div className="w-20 h-20 rounded-full bg-slate-300 flex items-center justify-center text-slate-600 font-extrabold text-base border-4 border-slate-200">
                Химия
              </div>
              <div className="absolute left-full ml-4 whitespace-nowrap bg-slate-100 py-1.5 px-3 rounded-xl border border-slate-200/80 text-xs font-bold text-slate-500 flex items-center gap-1.5">
                🔒 Закрыто
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

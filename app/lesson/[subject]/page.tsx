'use client';
import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { topics } from '@/lib/data/topics';

export default function SubjectTopicsPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = use(params);
  const subjectTopics = topics[subject];
  
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  // TODO: Implement actual completion logic using UserProfile from Firebase
  // For now, all topics are unlocked.

  if (!subjectTopics) {
    return <div className="p-8 text-center font-bold text-gray-500">Предмет не найден</div>;
  }

  const subjectNames: Record<string, string> = {
    physics: 'Физика',
    algebra: 'Алгебра'
  };

  return (
    <main className="min-h-screen bg-slate-50/50 flex flex-col items-center pb-24">
      <header className="w-full max-w-2xl flex justify-between items-center px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-sm sticky top-0 z-10">
        <Link href="/" className="text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-2 transition-colors text-sm">
          <span className="text-lg">←</span> Карта
        </Link>
        <h1 className="text-xl font-black text-slate-800">{subjectNames[subject] || subject}</h1>
        <div className="w-16" /> {/* Spacer */}
      </header>

      <div className="flex-1 w-full max-w-2xl p-8 space-y-6">
        <h2 className="text-2xl font-black text-slate-800 mb-2">Выберите тему</h2>
        
        {subjectTopics.map((topic, index) => {
          // For now, all topics are unlocked.
          const isUnlocked = true;
          const isCompleted = completedTopics.includes(topic.id);
          
          return (
            <Link 
              key={topic.id} 
              href={!isUnlocked ? '#' : `/lesson/${subject}/${topic.id}`}
              className={`w-full bg-white p-6 rounded-3xl border flex items-center justify-between transition-all shadow-sm ${!isUnlocked ? 'border-slate-200/80 opacity-60 cursor-not-allowed' : 'border-slate-200/80 hover:border-indigo-400 hover:shadow-md cursor-pointer group'}`}
            >
              <div className="flex items-center gap-5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base shadow-sm ${!isUnlocked ? 'bg-slate-100 text-slate-400' : isCompleted ? 'bg-emerald-100 text-emerald-600 border border-emerald-200' : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors border border-indigo-100'}`}>
                  {isCompleted ? '✓' : index + 1}
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-800 group-hover:text-indigo-600 transition-colors">{topic.title}</h3>
                  <p className="text-slate-500 text-sm font-medium mt-0.5">{topic.description}</p>
                </div>
              </div>
              
              <div className="text-slate-300">
                {!isUnlocked ? '🔒' : <span className={`font-bold text-xl inline-block transition-transform ${isCompleted ? 'text-emerald-500' : 'text-indigo-500 group-hover:translate-x-1'}`}>→</span>}
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

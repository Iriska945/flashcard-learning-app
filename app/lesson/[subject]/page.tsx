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
    <main className="min-h-screen bg-gray-50 flex flex-col items-center">
      <header className="w-full max-w-2xl flex justify-between items-center p-4 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <Link href="/" className="text-blue-500 hover:text-blue-700 font-bold flex items-center gap-2 transition-colors">
          <span className="text-xl">←</span> Карта
        </Link>
        <h1 className="text-xl font-bold text-gray-800">{subjectNames[subject] || subject}</h1>
        <div className="w-20" /> {/* Spacer */}
      </header>

      <div className="flex-1 w-full max-w-2xl p-6 py-8 flex flex-col gap-4">
        <h2 className="text-2xl font-black text-gray-800 mb-4">Выберите тему</h2>
        
        {subjectTopics.map((topic, index) => {
          // For now, all topics are unlocked.
          const isUnlocked = true;
          const isCompleted = completedTopics.includes(topic.id);
          
          return (
            <Link 
              key={topic.id} 
              href={!isUnlocked ? '#' : `/lesson/${subject}/${topic.id}`}
              className={`w-full bg-white p-5 rounded-2xl border-2 flex items-center justify-between transition-all ${!isUnlocked ? 'border-gray-200 opacity-60 cursor-not-allowed' : 'border-blue-100 hover:border-blue-300 hover:shadow-md cursor-pointer group'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-inner ${!isUnlocked ? 'bg-gray-100 text-gray-400' : isCompleted ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600 group-hover:bg-blue-500 group-hover:text-white transition-colors'}`}>
                  {isCompleted ? '✓' : index + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{topic.title}</h3>
                  <p className="text-gray-500 text-sm font-medium">{topic.description}</p>
                </div>
              </div>
              
              <div className="text-gray-300">
                {!isUnlocked ? '🔒' : <span className={`font-bold text-2xl inline-block transition-transform ${isCompleted ? 'text-green-400' : 'text-blue-400 group-hover:translate-x-1'}`}>→</span>}
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

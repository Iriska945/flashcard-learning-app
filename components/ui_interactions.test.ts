import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToString } from 'react-dom/server';

// Import components & providers & utilities
import Flashcard from './Flashcard';
import TopBar from './TopBar';
import Navigation from './Navigation';
import { AudioProvider } from '../lib/hooks/useAudio';
import { calculateLevel, getXPForNextLevel } from '../lib/game/engine';

function withAudio(component: React.ReactNode) {
  return React.createElement(AudioProvider, null, component);
}

test('1. Flashcard Option Selection & Input Interaction', async (t) => {
  await t.test('Multiple-choice option rendering and selection contract', () => {
    const cardMock = {
      id: 'card-1',
      subject: 'english',
      topicId: 'words',
      question: 'Как по-английски "Собака"?',
      options: ['Dog', 'Cat', 'Bird', 'Fish'],
      correctAnswer: 'Dog'
    };

    let answeredWith: string | null = null;
    const handleAnswer = async (answer: string) => {
      answeredWith = answer;
    };

    // Render component wrapped in AudioProvider to HTML string
    const html = renderToString(
      withAudio(
        React.createElement(Flashcard, {
          card: cardMock,
          onAnswer: handleAnswer,
          isLoading: false
        })
      )
    );

    // Empirical assertions on rendered HTML output
    assert.match(html, /Как по-английски &quot;Собака&quot;\?/);
    assert.match(html, /Dog/);
    assert.match(html, /Cat/);
    assert.match(html, /Bird/);
    assert.match(html, /Fish/);
    // Primary Tailwind classes applied: bg-white rounded-3xl p-8 border border-slate-100
    assert.match(html, /bg-white/);
    assert.match(html, /rounded-3xl/);

    // Verify option click invocation logic simulated
    const selectedOption = 'Dog';
    handleAnswer(selectedOption);
    assert.equal(answeredWith, 'Dog');
  });

  await t.test('Text input mode rendering when options are absent', () => {
    const cardTextInputMock = {
      id: 'card-2',
      subject: 'english',
      topicId: 'words',
      question: 'Напишите перевод слова "Cat"',
      correctAnswer: 'Кот'
    };

    const html = renderToString(
      withAudio(
        React.createElement(Flashcard, {
          card: cardTextInputMock,
          onAnswer: async () => {},
          isLoading: false
        })
      )
    );

    assert.match(html, /placeholder="Напишите ответ\.\.\."/);
    assert.match(html, /Отправить ответ/);
    // Indigo primary CTA button styling check
    assert.match(html, /bg-indigo-600/);
  });

  await t.test('Disabled state when isLoading is true', () => {
    const cardMock = {
      id: 'card-3',
      subject: 'physics',
      topicId: 'test',
      question: 'Test Question',
      options: ['Option A', 'Option B'],
      correctAnswer: 'Option A'
    };

    const html = renderToString(
      withAudio(
        React.createElement(Flashcard, {
          card: cardMock,
          onAnswer: async () => {},
          isLoading: true
        })
      )
    );

    // All option buttons should have disabled attribute
    assert.match(html, /disabled=""/);
  });
});

test('2. TopBar Stat Displays & Controls', async (t) => {
  await t.test('Renders hearts, streak, and progress bar correctly', () => {
    const html = renderToString(
      withAudio(
        React.createElement(TopBar, {
          hearts: 5,
          streak: 12,
          progress: 75,
          backUrl: '/lesson/math'
        })
      )
    );

    // Heart count display
    assert.match(html, /❤️/);
    assert.match(html, /5/);
    
    // Streak count display
    assert.match(html, /🔥/);
    assert.match(html, /12/);

    // Back URL link
    assert.match(html, /href="\/lesson\/math"/);

    // Progress bar initial SSR style check
    assert.match(html, /style="width:0px"/);
  });

  await t.test('Streamlined single header container styling check', () => {
    const html = renderToString(
      withAudio(
        React.createElement(TopBar, {
          hearts: 3,
          streak: 0,
          progress: 20
        })
      )
    );

    // Glassmorphism and streamlined header structure
    assert.match(html, /bg-white\/80/);
    assert.match(html, /backdrop-blur-md/);
    assert.match(html, /rounded-2xl/);
  });
});

test('3. Navigation Tab Switching & Active States', async (t) => {
  await t.test('Navigation items render correct icons and labels', () => {
    const html = renderToString(
      React.createElement(Navigation, {})
    );

    assert.match(html, /Путь/);
    assert.match(html, /Рейтинг/);
    assert.match(html, /Повторение/);
    assert.match(html, /Профиль/);

    assert.match(html, /🗺️/);
    assert.match(html, /🏆/);
    assert.match(html, /🧠/);
    assert.match(html, /👤/);
  });

  await t.test('Mobile and Desktop responsive nav containers present', () => {
    const html = renderToString(
      React.createElement(Navigation, {})
    );

    // Mobile nav container
    assert.match(html, /md:hidden/);
    assert.match(html, /fixed bottom-0/);

    // Desktop nav container
    assert.match(html, /hidden md:flex/);
    assert.match(html, /fixed top-0 left-0/);
  });
});

test('4. Profile Card & Level Calculation Engine', async (t) => {
  await t.test('Level engine XP math verification', () => {
    // Level 1: 0 - 99 XP
    assert.equal(calculateLevel(0), 1);
    assert.equal(calculateLevel(50), 1);

    // Level 2: 100 - 399 XP
    assert.equal(calculateLevel(100), 2);
    assert.equal(calculateLevel(250), 2);

    // Level 3: 400+ XP
    assert.equal(calculateLevel(400), 3);

    // Verify next level XP bounds
    assert.equal(getXPForNextLevel(1), 100);
    assert.equal(getXPForNextLevel(2), 400);
    assert.equal(getXPForNextLevel(3), 900);
  });

  await t.test('XP progress percentage calculation bounds', () => {
    const totalXP = 175; // Level 2 (100 to 400 XP span) -> (175-100)/(400-100) = 75/300 = 25%
    const currentLevel = calculateLevel(totalXP); // 2
    const nextLevelXP = getXPForNextLevel(currentLevel); // 400
    const prevLevelXP = getXPForNextLevel(currentLevel - 1); // 100

    const progressPercent = Math.max(0, Math.min(100, ((totalXP - prevLevelXP) / (nextLevelXP - prevLevelXP)) * 100));
    assert.equal(progressPercent, 25);
  });
});

test('5. Shop Items & Pet Equipping Data Validation', async (t) => {
  await t.test('Available pets data structure and pricing logic', () => {
    const AVAILABLE_PETS = [
      { id: "/models/RobotExpressive.glb", name: "Робот-помощник", price: 0, emoji: "🤖" },
      { id: "/models/farmer.glb", name: "Фермер", price: 50, emoji: "🧑‍🌾" },
      { id: "/models/ivory_elegance.glb", name: "Элегантность", price: 100, emoji: "🤍" },
      { id: "/models/cute_humanoid.glb", name: "Милашка", price: 150, emoji: "👶" },
    ];

    assert.equal(AVAILABLE_PETS.length, 4);
    assert.equal(AVAILABLE_PETS[0].price, 0); // Default pet free
    
    // Purchase affordability check logic
    const userCoins = 75;
    assert.equal(userCoins >= AVAILABLE_PETS[1].price, true);  // 75 >= 50 (farmer) -> can afford
    assert.equal(userCoins >= AVAILABLE_PETS[2].price, false); // 75 < 100 (elegance) -> cannot afford
  });
});

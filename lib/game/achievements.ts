export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first_blood", title: "Первый шаг", description: "Пройдите свой первый урок", icon: "👶" },
  { id: "streak_3", title: "В ударе", description: "Заходите 3 дня подряд", icon: "🔥" },
  { id: "streak_7", title: "Железная воля", description: "Заходите 7 дней подряд", icon: "📅" },
  { id: "rich", title: "Копилка", description: "Накопите 100 монет в профиле", icon: "💰" },
  { id: "scholar", title: "Эрудит", description: "Наберите 500 XP", icon: "🧠" },
  { id: "master", title: "Мастер", description: "Наберите 2000 XP", icon: "👑" },
];

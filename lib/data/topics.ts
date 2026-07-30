export interface Topic {
  id: string;
  title: string;
  description: string;
  locked: boolean;
}

export const topics: Record<string, Topic[]> = {
  physics: [
    { id: 'phys_7_topic_0', title: "Измерения и плотность", description: "Плотность, масса, объем", locked: false },
    { id: 'phys_7_topic_1', title: "Механическое движение", description: "Скорость, путь, время", locked: false },
    { id: 'phys_7_topic_2', title: "Сила и давление", description: "Давление, сила, площадь", locked: false },
    { id: 'phys_9_topic_0', title: "Кинематика", description: "Ускорение, скорость, перемещение", locked: false },
    { id: 'phys_9_topic_1', title: "Законы сохранения энергии", description: "Импульс, кинетическая и потенциальная энергия", locked: false },
    { id: 'phys_9_topic_2', title: "Колебания и волны", description: "Период, частота, длина волны", locked: false },
    { id: 'kinematics', title: 'Кинематика', description: 'Движение, скорость, ускорение', locked: false },
    { id: 'dynamics', title: 'Динамика', description: 'Законы Ньютона, силы', locked: false },
    { id: 'thermo', title: 'Термодинамика', description: 'Тепло, работа, энергия', locked: true },
    { id: 'electro', title: 'Электромагнетизм', description: 'Заряды, поля, ток', locked: true },
    { id: 'optics', title: 'Оптика', description: 'Свет, линзы, отражение', locked: true },
  ],
  algebra: [
    { id: 'alge_7_topic_0', title: "Свойства степеней", description: "Умножение, деление и возведение в степень", locked: false },
    { id: 'alge_7_topic_1', title: "Формулы сокращенного умножения", description: "Квадрат суммы, разность квадратов", locked: false },
    { id: 'alge_7_topic_2', title: "Линейные функции и графики", description: "Угловой коэффициент, пересечение с осями", locked: false },
    { id: 'alge_9_topic_0', title: "Арифметическая и геометрическая прогрессии", description: "Формулы n-го члена и суммы", locked: false },
    { id: 'alge_9_topic_1', title: "Элементы тригонометрии", description: "Синус, косинус, тангенс", locked: false },
    { id: 'alge_9_topic_2', title: "Системы нелинейных уравнений", description: "Метод подстановки, метод сложения", locked: false },
    { id: 'equations', title: 'Уравнения', description: 'Линейные и квадратные', locked: false },
    { id: 'inequalities', title: 'Неравенства', description: 'Системы и интервалы', locked: false },
    { id: 'functions', title: 'Функции и графики', description: 'Параболы, гиперболы', locked: true },
    { id: 'progressions', title: 'Прогрессии', description: 'Арифметическая и геометрическая', locked: true },
    { id: 'logarithms', title: 'Логарифмы', description: 'Свойства логарифмов', locked: true },
  ]
};

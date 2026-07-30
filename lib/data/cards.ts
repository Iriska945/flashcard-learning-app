export interface Flashcard {
  id: string;
  subject: string;
  topicId: string; // Связь с конкретной темой
  question: string;
  correctAnswer: string;
  options?: string[]; // Варианты ответов (если есть, то это тест, если нет - ввод с клавиатуры)
}

export const initialCards: Flashcard[] = [
  {
    id: '6fd30299-cc61-49e7-8803-0d6a3ad7f8d0',
    subject: 'physics',
    topicId: 'phys_7_topic_0',
    question: "В каких единицах измеряется плотность в Международной системе единиц (СИ)?",
    correctAnswer: "кг/м³",
    options: ["кг/м³","г/см³","Н/м²","м/с"]
  },
  {
    id: '0fd253db-b5f3-4e9d-a439-c0d09f6c7e78',
    subject: 'physics',
    topicId: 'phys_7_topic_0',
    question: "Тело имеет массу 10 кг и объем 2 м³. Какова его плотность?",
    correctAnswer: "5 кг/м³",
    options: ["5 кг/м³","20 кг/м³","0.2 кг/м³","12 кг/м³"]
  },
  {
    id: '94121695-b8da-4a9a-bf20-dc8525fb6a6d',
    subject: 'physics',
    topicId: 'phys_7_topic_0',
    question: "Как изменится плотность однородного деревянного бруска, если распилить его ровно пополам?",
    correctAnswer: "Не изменится",
    options: ["Уменьшится в 2 раза","Увеличится в 2 раза","Не изменится","Уменьшится в 4 раза"]
  },
  {
    id: 'f07bde9a-2967-4b59-aa98-a0db9641dcbb',
    subject: 'physics',
    topicId: 'phys_7_topic_0',
    question: "Металлический блок имеет размеры 2м × 2м × 1м и общую массу 2000 кг. Какова плотность этого металла?",
    correctAnswer: "500 кг/м³",
    options: ["500 кг/м³","1000 кг/м³","2000 кг/м³","8000 кг/м³"]
  },
  {
    id: '84174940-3475-4196-8dfc-355588a34ef3',
    subject: 'physics',
    topicId: 'phys_7_topic_0',
    question: "Сплав получен путем смешивания 2 кг металла А (плотность 4000 кг/м³) и 3 кг металла Б (плотность 6000 кг/м³). Считая, что объем сплава равен сумме объемов исходных металлов, найдите плотность сплава.",
    correctAnswer: "Общая масса = 5 кг. Объем А = 2 / 4000 = 0.0005 м³. Объем Б = 3 / 6000 = 0.0005 м³. Общий объем = 0.001 м³. Плотность = 5 кг / 0.001 м³ = 5000 кг/м³."
  },
  {
    id: '404076d7-2ec7-41ef-8aea-04e61800430e',
    subject: 'physics',
    topicId: 'phys_7_topic_1',
    question: "Какая формула правильно выражает среднюю скорость?",
    correctAnswer: "v = s / t",
    options: ["v = s / t","v = s * t","v = t / s","v = m / V"]
  },
  {
    id: 'a84be8af-f212-45c5-a406-eabe4046e5e7',
    subject: 'physics',
    topicId: 'phys_7_topic_1',
    question: "Автомобиль проехал 150 км за 3 часа. Какова его средняя скорость?",
    correctAnswer: "50 км/ч",
    options: ["50 км/ч","450 км/ч","30 км/ч","153 км/ч"]
  },
  {
    id: '1733caa5-e82d-4eed-a4e2-791e58e0b5e1',
    subject: 'physics',
    topicId: 'phys_7_topic_1',
    question: "Сколько метров в секунду (м/с) составляют 36 км/ч?",
    correctAnswer: "10 м/с",
    options: ["10 м/с","36 м/с","100 м/с","3.6 м/с"]
  },
  {
    id: '7d3fe574-2b5c-4b52-8801-3cc395da7944',
    subject: 'physics',
    topicId: 'phys_7_topic_1',
    question: "Поезд двигался со скоростью 60 км/ч в течение 2 часов, затем стоял 1 час, а после ехал со скоростью 90 км/ч еще 1 час. Какова средняя скорость за весь путь (4 часа)?",
    correctAnswer: "52.5 км/ч",
    options: ["75 км/ч","52.5 км/ч","50 км/ч","70 км/ч"]
  },
  {
    id: '4929d03f-de38-4d0c-af6e-4292b92f2120',
    subject: 'physics',
    topicId: 'phys_7_topic_1',
    question: "Человек прошел от пункта А до пункта Б с постоянной скоростью 4 км/ч и сразу же вернулся обратно со скоростью 6 км/ч. Вычислите среднюю скорость на всем пути туда и обратно.",
    correctAnswer: "Пусть расстояние d. Время туда = d/4, время обратно = d/6. Общее время = 5d/12. Общий путь = 2d. Средняя скорость = 2d / (5d/12) = 24/5 = 4.8 км/ч."
  },
  {
    id: '3fe08a57-5350-4967-b9f9-305aad3c7d8f',
    subject: 'physics',
    topicId: 'phys_7_topic_2',
    question: "В чем измеряется давление в системе СИ?",
    correctAnswer: "Паскаль",
    options: ["Ньютон","Паскаль","Джоуль","Ватт"]
  },
  {
    id: '366c12f6-573f-4837-b5a1-63bdfe83e509',
    subject: 'physics',
    topicId: 'phys_7_topic_2',
    question: "Если сила 100 Н равномерно распределена по площади 2 м², чему равно давление?",
    correctAnswer: "50 Па",
    options: ["200 Па","50 Па","100 Па","0.02 Па"]
  },
  {
    id: '7107322f-abfa-40bf-8a3e-64e268a7fd02',
    subject: 'physics',
    topicId: 'phys_7_topic_2',
    question: "Какое из действий УВЕЛИЧИТ давление, оказываемое на землю?",
    correctAnswer: "Уменьшение площади опоры",
    options: ["Увеличение площади опоры","Уменьшение площади опоры","Уменьшение массы тела","Лечь на землю вместо того, чтобы стоять"]
  },
  {
    id: '30cb4c40-c426-4c82-ae0b-b2dc833ea13e',
    subject: 'physics',
    topicId: 'phys_7_topic_2',
    question: "Тяжелый ящик весом 500 Н имеет площадь основания 0.5 м². Какое давление он оказывает на пол?",
    correctAnswer: "1000 Па",
    options: ["250 Па","1000 Па","100 Па","500 Па"]
  },
  {
    id: '37342714-8f95-4bd4-9604-19447c5b0235',
    subject: 'physics',
    topicId: 'phys_7_topic_2',
    question: "Сплошной куб с длиной ребра 0.2 м имеет плотность 2500 кг/м³. Вычислите давление, которое он оказывает на горизонтальный стол. (g = 10 Н/кг)",
    correctAnswer: "Объем = 0.2³ = 0.008 м³. Масса = 2500 * 0.008 = 20 кг. Сила тяжести = 20 * 10 = 200 Н. Площадь основания = 0.2² = 0.04 м². Давление = 200 / 0.04 = 5000 Па."
  },
  {
    id: 'c858095c-9e67-4495-9f86-e0f2835f51f8',
    subject: 'algebra',
    topicId: 'alge_7_topic_0',
    question: "Упростите выражение x³ · x⁴.",
    correctAnswer: "x⁷",
    options: ["x⁷","x¹²","x¹","2x⁷"]
  },
  {
    id: 'a63a4d7e-ef8e-4985-ad3d-a69591c4b961',
    subject: 'algebra',
    topicId: 'alge_7_topic_0',
    question: "Упростите (y²)⁵.",
    correctAnswer: "y¹⁰",
    options: ["y¹⁰","y⁷","y²⁵","y³"]
  },
  {
    id: 'c7bd9d08-7de7-4568-80ab-b1ed9a6828f9',
    subject: 'algebra',
    topicId: 'alge_7_topic_0',
    question: "Вычислите 2⁵ / 2².",
    correctAnswer: "8",
    options: ["8","4","16","6"]
  },
  {
    id: '86f706a4-64dc-4711-88e6-5243b48d1514',
    subject: 'algebra',
    topicId: 'alge_7_topic_0',
    question: "Упростите выражение (3a²b³)². В ответе должно получиться:",
    correctAnswer: "9a⁴b⁶",
    options: ["6a⁴b⁶","9a⁴b⁶","9a²b⁵","3a⁴b⁶"]
  },
  {
    id: 'a38d9cdd-fea8-48d5-b152-e8f102d91e7c',
    subject: 'algebra',
    topicId: 'alge_7_topic_0',
    question: "Решите показательное уравнение: 4^x · 2^{x+1} = 32.",
    correctAnswer: "4^x = (2²)^x = 2^{2x}. Уравнение: 2^{2x} · 2^{x+1} = 2⁵. 2^{3x+1} = 2⁵. Отсюда 3x + 1 = 5, следовательно 3x = 4, x = 4/3."
  },
  {
    id: 'd968e6f9-8af7-401e-8cbb-9c9b2e3682e8',
    subject: 'algebra',
    topicId: 'alge_7_topic_1',
    question: "Раскройте скобки: (x + 3)².",
    correctAnswer: "x² + 6x + 9",
    options: ["x² + 9","x² + 6x + 9","x² + 3x + 9","x² + 6x + 6"]
  },
  {
    id: '2b38f262-ee73-40ea-bf9e-d0f23708a93a',
    subject: 'algebra',
    topicId: 'alge_7_topic_1',
    question: "Разложите на множители выражение y² - 16.",
    correctAnswer: "(y-4)(y+4)",
    options: ["(y-4)(y+4)","(y-16)(y+1)","(y-4)²","(y+4)²"]
  },
  {
    id: 'aecc21d4-6e15-4dfd-bb42-b58ddfbd3709',
    subject: 'algebra',
    topicId: 'alge_7_topic_1',
    question: "Какое из выражений равно (2a - 5)²?",
    correctAnswer: "4a² - 20a + 25",
    options: ["4a² - 25","4a² - 10a + 25","4a² - 20a + 25","2a² - 20a + 25"]
  },
  {
    id: '43ffe72c-576a-461e-a562-8a0eef335d66',
    subject: 'algebra',
    topicId: 'alge_7_topic_1',
    question: "Вычислите 51² - 49² без использования калькулятора.",
    correctAnswer: "200",
    options: ["200","100","4","400"]
  },
  {
    id: '816fa17d-979a-4cca-adae-b65854ce2656',
    subject: 'algebra',
    topicId: 'alge_7_topic_1',
    question: "Известно, что x + y = 7 и xy = 10. Найдите значение выражения x² + y².",
    correctAnswer: "Используем формулу (x+y)² = x² + 2xy + y². Подставляем значения: (7)² = x² + 2(10) + y². 49 = x² + 20 + y². Следовательно, x² + y² = 29."
  },
  {
    id: 'c4c56426-1cf0-4a79-a87d-8404e0f8a304',
    subject: 'algebra',
    topicId: 'alge_7_topic_2',
    question: "Чему равно значение функции y = 3x - 4 в точке пересечения с осью OY (где x=0)?",
    correctAnswer: "-4",
    options: ["3","-4","4","-3"]
  },
  {
    id: '1ff6e393-02e6-42a0-9a1a-fca12bf8a323',
    subject: 'algebra',
    topicId: 'alge_7_topic_2',
    question: "Если прямая проходит через начало координат (0,0), что можно сказать о коэффициентах уравнения y = kx + b?",
    correctAnswer: "b = 0",
    options: ["k = 0","b = 0","k = 1","b = 1"]
  },
  {
    id: '4df346f6-8dbb-44c2-9230-8c5c9f0ecfb6',
    subject: 'algebra',
    topicId: 'alge_7_topic_2',
    question: "Какая из точек лежит на графике функции y = -2x + 5?",
    correctAnswer: "(2, 1)",
    options: ["(1, 4)","(2, 1)","(0, 0)","(3, -2)"]
  },
  {
    id: 'f046479f-fa0d-4ef5-9849-a1c48753d496',
    subject: 'algebra',
    topicId: 'alge_7_topic_2',
    question: "Чему равен угловой коэффициент (k) прямой, проходящей через точки (1, 2) и (3, 8)?",
    correctAnswer: "3",
    options: ["3","4","-3","1/3"]
  },
  {
    id: 'b7c322de-f75a-4b58-b835-b7b1aedb1d52',
    subject: 'algebra',
    topicId: 'alge_7_topic_2',
    question: "Найдите уравнение линейной функции, график которой параллелен прямой y = 4x - 7 и проходит через точку (-2, 5).",
    correctAnswer: "Параллельные прямые имеют одинаковый угловой коэффициент, значит k = 4. Уравнение имеет вид y = 4x + b. Подставим координаты точки: 5 = 4(-2) + b, 5 = -8 + b, b = 13. Итоговое уравнение: y = 4x + 13."
  },
  {
    id: '6cf13b78-3d32-41a1-bd99-37f999b8fba7',
    subject: 'physics',
    topicId: 'phys_9_topic_0',
    question: "Что именно характеризует ускорение?",
    correctAnswer: "Быстроту изменения скорости",
    options: ["Быстроту изменения расстояния","Быстроту изменения скорости","Пройденный путь","Максимальную скорость"]
  },
  {
    id: '6b77fbc5-9b23-4c70-a0cc-a6d6475fbbdc',
    subject: 'physics',
    topicId: 'phys_9_topic_0',
    question: "Автомобиль начинает движение из состояния покоя с ускорением 2 м/с². Какова его скорость через 5 секунд?",
    correctAnswer: "10 м/с",
    options: ["10 м/с","7 м/с","2.5 м/с","20 м/с"]
  },
  {
    id: 'cfbb336e-7290-4609-ac76-a0288f82038f',
    subject: 'physics',
    topicId: 'phys_9_topic_0',
    question: "Какое расстояние пролетит тело, падающее без начальной скорости, за первые 3 секунды? (g = 10 м/с²)",
    correctAnswer: "45 м",
    options: ["15 м","30 м","45 м","90 м"]
  },
  {
    id: 'ff723f34-4dec-4ab2-838e-c6dfe1e2f224',
    subject: 'physics',
    topicId: 'phys_9_topic_0',
    question: "Тело, двигаясь со скоростью 20 м/с, тормозит и полностью останавливается за 4 секунды. Каково его ускорение?",
    correctAnswer: "-5 м/с²",
    options: ["-5 м/с²","5 м/с²","-80 м/с²","0.2 м/с²"]
  },
  {
    id: '853202a5-a3b6-4a72-a3f9-ba424b591b6b',
    subject: 'physics',
    topicId: 'phys_9_topic_0',
    question: "Поезд начинает движение с постоянным ускорением. Первые 100 метров он проходит за 10 секунд. За какое время он пройдет следующие 100 метров?",
    correctAnswer: "Сначала найдем ускорение: 100 = 0.5 * a * 10² -> a = 2 м/с². Время для прохождения 200 метров: 200 = 0.5 * 2 * t² -> t² = 200 -> t = √200 ≈ 14.14 с. Время на вторые 100 метров: 14.14 - 10 = 4.14 секунды."
  },
  {
    id: '8fcdbbea-6662-46f1-8f6a-3f597b95a025',
    subject: 'physics',
    topicId: 'phys_9_topic_1',
    question: "От каких двух величин зависит импульс тела?",
    correctAnswer: "От массы и скорости",
    options: ["От массы и скорости","От массы и высоты","От силы и времени","От скорости и ускорения"]
  },
  {
    id: 'dbb24ccf-56e6-4d64-8310-e8c5a1a7261c',
    subject: 'physics',
    topicId: 'phys_9_topic_1',
    question: "Мяч массой 2 кг летит со скоростью 3 м/с. Чему равна его кинетическая энергия?",
    correctAnswer: "9 Дж",
    options: ["6 Дж","9 Дж","18 Дж","3 Дж"]
  },
  {
    id: 'd3c50270-d3bd-4b84-8f78-6453611eb7a3',
    subject: 'physics',
    topicId: 'phys_9_topic_1',
    question: "Тело массой 5 кг поднято на высоту 4 метра над землей. Какова его потенциальная энергия? (g = 10 м/с²)",
    correctAnswer: "200 Дж",
    options: ["20 Дж","50 Дж","200 Дж","100 Дж"]
  },
  {
    id: '869752c1-dec4-4dc5-9871-61cda8f75bd5',
    subject: 'physics',
    topicId: 'phys_9_topic_1',
    question: "Два фигуриста, находясь в покое, отталкиваются друг от друга. Фигурист А (масса 50 кг) едет влево со скоростью 2 м/с. Какова скорость фигуриста Б, если его масса 40 кг?",
    correctAnswer: "2.5 м/с вправо",
    options: ["2 м/с вправо","2.5 м/с вправо","1.6 м/с вправо","5 м/с вправо"]
  },
  {
    id: 'a68f3bba-9941-4622-bfec-62c9ea873b7c',
    subject: 'physics',
    topicId: 'phys_9_topic_1',
    question: "Маятник массой 0.5 кг отпущен из горизонтального положения (нить натянута горизонтально). Длина нити 2 метра. Сопротивлением воздуха пренебрегаем. Чему равна сила натяжения нити в тот момент, когда маятник проходит самую нижнюю точку? (g = 10 м/с²)",
    correctAnswer: "В нижней точке потенциальная энергия переходит в кинетическую: mgh = mv²/2 (h = 2 м). Отсюда v² = 2gh. Сила натяжения T = сила тяжести + центростремительная сила = mg + m(v²/R) = mg + m(2gh/h) = 3mg. T = 3 * 0.5 * 10 = 15 Н."
  },
  {
    id: '6a664bf9-3be3-426e-84c8-7dd1f65bae7e',
    subject: 'physics',
    topicId: 'phys_9_topic_2',
    question: "Какова связь между периодом (T) колебания и его частотой (ν)?",
    correctAnswer: "T = 1 / ν",
    options: ["T = ν","T = 1 / ν","T = ν²","Они не связаны"]
  },
  {
    id: '446dfba2-24d5-448e-9b60-bc4f92000335',
    subject: 'physics',
    topicId: 'phys_9_topic_2',
    question: "Волна имеет длину 2 метра и частоту 5 Гц. Какова скорость волны?",
    correctAnswer: "10 м/с",
    options: ["10 м/с","2.5 м/с","7 м/с","0.4 м/с"]
  },
  {
    id: 'df77754e-4242-4d4d-a999-c1897348d22e',
    subject: 'physics',
    topicId: 'phys_9_topic_2',
    question: "Как изменится период колебаний математического маятника, если длину нити увеличить в 4 раза?",
    correctAnswer: "Увеличится в 2 раза",
    options: ["Увеличится в 2 раза","Увеличится в 4 раза","Уменьшится в 2 раза","Не изменится"]
  },
  {
    id: '64666fab-1523-45c8-a0c0-d12d410d130e',
    subject: 'physics',
    topicId: 'phys_9_topic_2',
    question: "Пружинный маятник совершает 20 полных колебаний за 10 секунд. Какова его частота?",
    correctAnswer: "2 Гц",
    options: ["0.5 Гц","2 Гц","200 Гц","10 Гц"]
  },
  {
    id: 'da649b4f-c986-479d-bd43-7f7141bd67bd',
    subject: 'physics',
    topicId: 'phys_9_topic_2',
    question: "Звуковая волна распространяется в воздухе со скоростью 340 м/с. Затем она переходит в жидкость, где ее скорость возрастает до 1360 м/с. Если длина волны в воздухе составляла 0.5 м, чему будет равна длина волны в жидкости?",
    correctAnswer: "Частота волны не меняется при переходе из одной среды в другую. Частота = 340 / 0.5 = 680 Гц. Новая длина волны = скорость / частота = 1360 / 680 = 2 метра."
  },
  {
    id: 'c4e09687-a3ca-4b69-a99d-7612c9806362',
    subject: 'algebra',
    topicId: 'alge_9_topic_0',
    question: "В арифметической прогрессии 3, 7, 11, 15... чему равна разность (d)?",
    correctAnswer: "4",
    options: ["3","4","7","11"]
  },
  {
    id: '87bfa699-6a41-4ad1-9607-0316dc3c0a19',
    subject: 'algebra',
    topicId: 'alge_9_topic_0',
    question: "Найдите 10-й член арифметической прогрессии, если a_1 = 5 и d = 2.",
    correctAnswer: "23",
    options: ["20","23","25","27"]
  },
  {
    id: '69406bb1-e53d-4b96-9d58-ebb094a5e129',
    subject: 'algebra',
    topicId: 'alge_9_topic_0',
    question: "В геометрической прогрессии b_1 = 3, а знаменатель q = 2. Найдите 4-й член (b_4).",
    correctAnswer: "24",
    options: ["24","12","48","81"]
  },
  {
    id: '6cf2ae62-f87d-408e-96e6-0e140433978d',
    subject: 'algebra',
    topicId: 'alge_9_topic_0',
    question: "Найдите сумму первых 50 натуральных чисел (1 + 2 + ... + 50).",
    correctAnswer: "1275",
    options: ["1250","1275","2500","2550"]
  },
  {
    id: '44e27866-adf0-45cd-88a7-0d51f2b36d75',
    subject: 'algebra',
    topicId: 'alge_9_topic_0',
    question: "Сумма первых трех членов геометрической прогрессии равна 21, а их произведение равно 216. Найдите эти три числа.",
    correctAnswer: "Пусть члены b/q, b, bq. Произведение: b³ = 216, значит b = 6. Сумма: 6/q + 6 + 6q = 21. Решаем уравнение: 2/q + 2q = 5, 2q² - 5q + 2 = 0. Корни q = 2 и q = 1/2. Числа: 3, 6, 12 или 12, 6, 3."
  },
  {
    id: 'fad24827-7e7b-40a4-a762-5f09ac428cce',
    subject: 'algebra',
    topicId: 'alge_9_topic_1',
    question: "Чему равно точное значение sin(30°)?",
    correctAnswer: "1/2",
    options: ["1/2","√2/2","√3/2","1"]
  },
  {
    id: '52a5bb3b-0b90-4fb6-9ffa-5a0636c89c64',
    subject: 'algebra',
    topicId: 'alge_9_topic_1',
    question: "Если cosα = 0.6 (угол α — острый), чему равен sinα?",
    correctAnswer: "0.8",
    options: ["0.8","0.4","0.5","0.64"]
  },
  {
    id: '8c284fbb-5846-469b-a351-9cd0c7c49a13',
    subject: 'algebra',
    topicId: 'alge_9_topic_1',
    question: "Упростите выражение: 1 - sin²α.",
    correctAnswer: "cos²α",
    options: ["sin²α","cos²α","tan²α","1"]
  },
  {
    id: 'f37b4024-8e4d-42fe-9589-17f2ae03cd0a',
    subject: 'algebra',
    topicId: 'alge_9_topic_1',
    question: "Найдите tanα, если sinα = 3/5, а cosα = 4/5.",
    correctAnswer: "3/4",
    options: ["4/3","3/4","5/4","1"]
  },
  {
    id: '6a5a1aa5-904e-4848-a824-e1fe36991bd1',
    subject: 'algebra',
    topicId: 'alge_9_topic_1',
    question: "Упростите тригонометрическое выражение, избавившись от дробей: (sinα / (1 + cosα)) + ((1 + cosα) / sinα).",
    correctAnswer: "Приведем к общему знаменателю sinα(1+cosα). Числитель станет: sin²α + (1+cosα)² = sin²α + 1 + 2cosα + cos²α. Так как sin²α + cos²α = 1, числитель равен 2 + 2cosα = 2(1+cosα). Дробь сокращается, остается 2 / sinα."
  },
  {
    id: '397fc152-10ff-4bd0-ba7b-e5b5d77748d6',
    subject: 'algebra',
    topicId: 'alge_9_topic_2',
    question: "Сколько действительных решений имеет система уравнений y = x² и y = -1?",
    correctAnswer: "0",
    options: ["0","1","2","Бесконечно много"]
  },
  {
    id: 'ef6ae51e-a9b2-47d2-a692-1a19397049ed',
    subject: 'algebra',
    topicId: 'alge_9_topic_2',
    question: "Решите систему: x + y = 5 и xy = 6. Какие возможны пары (x, y)?",
    correctAnswer: "(2, 3) или (3, 2)",
    options: ["(1, 4) или (4, 1)","(2, 3) или (3, 2)","(-2, -3) или (-3, -2)","(0, 5) или (5, 0)"]
  },
  {
    id: '907fcbc1-dee1-4707-a6b2-3c08c3c840fe',
    subject: 'algebra',
    topicId: 'alge_9_topic_2',
    question: "Система x² + y² = 25 и x = 3 описывает пересечение окружности и прямой. Каковы точки их пересечения?",
    correctAnswer: "(3, 4) и (3, -4)",
    options: ["(3, 4) и (3, -4)","(3, 5) и (3, -5)","(4, 3) и (-4, 3)","(3, 0) и (0, 4)"]
  },
  {
    id: 'ee50eac2-31c0-4912-b846-c42644688bc1',
    subject: 'algebra',
    topicId: 'alge_9_topic_2',
    question: "Какая подстановка наиболее удобна для быстрого решения системы x - y = 2 и x² + y² = 10?",
    correctAnswer: "x = 2 + y",
    options: ["x = 2 + y","y = 2 + x","x = 2 - y","x = √(10 - y²)"]
  },
  {
    id: '0bb0ce25-f264-4223-8009-19e451ef095d',
    subject: 'algebra',
    topicId: 'alge_9_topic_2',
    question: "Решите систему уравнений: x² + y² = 13 и x² - y² = 5. Запишите все возможные пары решений (x,y).",
    correctAnswer: "Сложим оба уравнения: 2x² = 18 -> x² = 9 -> x = ±3. Вычтем из первого второе: 2y² = 8 -> y² = 4 -> y = ±2. Получаем 4 пары решений: (3, 2), (3, -2), (-3, 2), (-3, -2)."
  },
  // ================= ФИЗИКА =================
  // 1. Кинематика
  {
    id: 'phys_kin_1',
    subject: 'physics',
    topicId: 'kinematics',
    question: 'Как называется физическая величина, равная отношению пройденного пути ко времени?',
    correctAnswer: 'Скорость',
    options: ['Ускорение', 'Скорость', 'Масса', 'Сила']
  },
  {
    id: 'phys_kin_2',
    subject: 'physics',
    topicId: 'kinematics',
    question: 'Что характеризует ускорение?',
    correctAnswer: 'Быстроту изменения скорости',
    options: ['Пройденный путь', 'Инертность тела', 'Быстроту изменения скорости', 'Направление движения']
  },
  {
    id: 'phys_kin_3',
    subject: 'physics',
    topicId: 'kinematics',
    question: 'Тело движется с постоянным ускорением 2 м/с² из состояния покоя. Какую скорость оно наберет через 5 секунд?',
    correctAnswer: '10',
    options: ['5', '10', '20', '2.5']
  },
  {
    id: 'phys_kin_4',
    subject: 'physics',
    topicId: 'kinematics',
    question: 'Автомобиль разгоняется от 0 до 20 м/с за 4 секунды. Какой путь он пройдет за это время? (в метрах)',
    correctAnswer: '40',
    // Без options — это текстовый ввод, проверяемый ИИ
  },

  // 2. Динамика
  {
    id: 'phys_dyn_1',
    subject: 'physics',
    topicId: 'dynamics',
    question: 'Какой закон Ньютона утверждает, что сила равна массе, умноженной на ускорение (F=ma)?',
    correctAnswer: 'Второй',
    options: ['Первый', 'Второй', 'Третий', 'Четвертый']
  },
  {
    id: 'phys_dyn_2',
    subject: 'physics',
    topicId: 'dynamics',
    question: 'Как называется сила, с которой Земля притягивает к себе тела?',
    correctAnswer: 'Сила тяжести',
    options: ['Сила упругости', 'Сила трения', 'Сила реакции опоры', 'Сила тяжести']
  },
  {
    id: 'phys_dyn_3',
    subject: 'physics',
    topicId: 'dynamics',
    question: 'Какая сила трения обычно больше?',
    correctAnswer: 'Покоя',
    options: ['Скольжения', 'Покоя', 'Качения', 'Они всегда равны']
  },
  {
    id: 'phys_dyn_4',
    subject: 'physics',
    topicId: 'dynamics',
    question: 'На тело массой 5 кг действует горизонтальная сила 20 Н. Коэффициент трения равен 0,2. Каково ускорение тела? (g=10 м/с²)',
    correctAnswer: '2',
  },

  // 3. Термодинамика
  {
    id: 'phys_therm_1',
    subject: 'physics',
    topicId: 'thermo',
    question: 'Процесс, происходящий при постоянной температуре, называется...',
    correctAnswer: 'Изотермический',
    options: ['Изохорный', 'Изобарный', 'Изотермический', 'Адиабатный']
  },
  {
    id: 'phys_therm_2',
    subject: 'physics',
    topicId: 'thermo',
    question: 'В каком состоянии вещество не имеет ни собственной формы, ни объема?',
    correctAnswer: 'Газообразное',
    options: ['Твердое', 'Жидкое', 'Газообразное', 'Плазма']
  },
  {
    id: 'phys_therm_3',
    subject: 'physics',
    topicId: 'thermo',
    question: 'Чему примерно равен абсолютный нуль температуры по шкале Цельсия?',
    correctAnswer: '-273',
    options: ['0', '-100', '-273', '-300']
  },
  {
    id: 'phys_therm_4',
    subject: 'physics',
    topicId: 'thermo',
    question: 'Какое количество теплоты потребуется для нагревания 2 кг воды на 10 градусов? (Удельная теплоемкость воды 4200 Дж/кг·°C)',
    correctAnswer: '84000',
  },

  // 4. Электромагнетизм
  {
    id: 'phys_el_1',
    subject: 'physics',
    topicId: 'electro',
    question: 'Как называются элементарные частицы, имеющие отрицательный электрический заряд?',
    correctAnswer: 'Электроны',
    options: ['Протоны', 'Нейтроны', 'Электроны', 'Позитроны']
  },
  {
    id: 'phys_el_2',
    subject: 'physics',
    topicId: 'electro',
    question: 'Единица измерения силы электрического тока?',
    correctAnswer: 'Ампер',
    options: ['Вольт', 'Ом', 'Ампер', 'Ватт']
  },
  {
    id: 'phys_el_3',
    subject: 'physics',
    topicId: 'electro',
    question: 'Два проводника сопротивлением 2 Ом и 3 Ом соединены последовательно. Каково их общее сопротивление?',
    correctAnswer: '5',
    options: ['1.2', '5', '6', '1']
  },
  {
    id: 'phys_el_4',
    subject: 'physics',
    topicId: 'electro',
    question: 'Напряжение в сети 220 В. Мощность электрочайника 2200 Вт. Какой ток течет через чайник? (в Амперах)',
    correctAnswer: '10',
  },

  // 5. Оптика
  {
    id: 'phys_opt_1',
    subject: 'physics',
    topicId: 'optics',
    question: 'Как называется явление огибания светом препятствий?',
    correctAnswer: 'Дифракция',
    options: ['Дисперсия', 'Интерференция', 'Дифракция', 'Поляризация']
  },
  {
    id: 'phys_opt_2',
    subject: 'physics',
    topicId: 'optics',
    question: 'Что происходит с лучом света при переходе из менее плотной среды в более плотную?',
    correctAnswer: 'Преломление',
    options: ['Полное отражение', 'Преломление', 'Поглощение', 'Ускорение']
  },
  {
    id: 'phys_opt_3',
    subject: 'physics',
    topicId: 'optics',
    question: 'Скорость света в вакууме составляет примерно ... км/с',
    correctAnswer: '300000',
    options: ['300', '3000', '30000', '300000']
  },
  {
    id: 'phys_opt_4',
    subject: 'physics',
    topicId: 'optics',
    question: 'Оптическая сила линзы равна 5 дптр. Чему равно её фокусное расстояние в метрах?',
    correctAnswer: '0.2',
  },

  // ================= АЛГЕБРА =================
  // 1. Уравнения
  {
    id: 'alg_eq_1',
    subject: 'algebra',
    topicId: 'equations',
    question: 'Как называется равенство, содержащее неизвестное?',
    correctAnswer: 'Уравнение',
    options: ['Неравенство', 'Тождество', 'Уравнение', 'Функция']
  },
  {
    id: 'alg_eq_2',
    subject: 'algebra',
    topicId: 'equations',
    question: 'Если дискриминант квадратного уравнения равен нулю, сколько действительных корней оно имеет?',
    correctAnswer: 'Один',
    options: ['Ноль', 'Один', 'Два', 'Бесконечно много']
  },
  {
    id: 'alg_eq_3',
    subject: 'algebra',
    topicId: 'equations',
    question: 'Реши уравнение: 3x - 5 = 10',
    correctAnswer: '5',
    options: ['3', '5', '15', '-5']
  },
  {
    id: 'alg_eq_4',
    subject: 'algebra',
    topicId: 'equations',
    question: 'Найди больший корень квадратного уравнения: x² - 5x + 6 = 0',
    correctAnswer: '3',
  },

  // 2. Неравенства
  {
    id: 'alg_ineq_1',
    subject: 'algebra',
    topicId: 'inequalities',
    question: 'Что происходит со знаком неравенства при умножении обеих частей на отрицательное число?',
    correctAnswer: 'Меняется на противоположный',
    options: ['Остается прежним', 'Меняется на противоположный', 'Неравенство становится тождеством', 'Знак исчезает']
  },
  {
    id: 'alg_ineq_2',
    subject: 'algebra',
    topicId: 'inequalities',
    question: 'При каком условии дробь a/b > 0 ?',
    correctAnswer: 'Если a и b имеют одинаковые знаки',
    options: ['Если a > b', 'Если a и b положительные', 'Если a и b имеют одинаковые знаки', 'Если b = 0']
  },
  {
    id: 'alg_ineq_3',
    subject: 'algebra',
    topicId: 'inequalities',
    question: 'Какой промежуток является решением неравенства -2x < 8 ?',
    correctAnswer: '(-4; +∞)',
    options: ['(-∞; -4)', '(-4; +∞)', '[-4; +∞)', '(-∞; -4]']
  },
  {
    id: 'alg_ineq_4',
    subject: 'algebra',
    topicId: 'inequalities',
    question: 'Реши систему неравенств: x > 2 и x < 5. Сколько целых чисел является ее решением?',
    correctAnswer: '2',
  },

  // 3. Функции и графики
  {
    id: 'alg_func_1',
    subject: 'algebra',
    topicId: 'functions',
    question: 'Как называется график квадратичной функции?',
    correctAnswer: 'Парабола',
    options: ['Прямая', 'Гипербола', 'Парабола', 'Синусоида']
  },
  {
    id: 'alg_func_2',
    subject: 'algebra',
    topicId: 'functions',
    question: 'Какая линия является графиком функции y = kx + b ?',
    correctAnswer: 'Прямая',
    options: ['Прямая', 'Окружность', 'Парабола', 'Гипербола']
  },
  {
    id: 'alg_func_3',
    subject: 'algebra',
    topicId: 'functions',
    question: 'В какой точке функция y = x² - 4 пересекает ось Y?',
    correctAnswer: '-4',
    options: ['2', '-2', '0', '-4']
  },
  {
    id: 'alg_func_4',
    subject: 'algebra',
    topicId: 'functions',
    question: 'Найди координаты вершины параболы y = x² - 4x + 3. (в ответ запиши только значение x)',
    correctAnswer: '2',
  },

  // 4. Прогрессии
  {
    id: 'alg_prog_1',
    subject: 'algebra',
    topicId: 'progressions',
    question: 'Как называется число, на которое каждый следующий член арифметической прогрессии отличается от предыдущего?',
    correctAnswer: 'Разность',
    options: ['Знаменатель', 'Частное', 'Разность', 'Сумма']
  },
  {
    id: 'alg_prog_2',
    subject: 'algebra',
    topicId: 'progressions',
    question: 'Если каждый член прогрессии получается умножением предыдущего на постоянное число, это ... прогрессия.',
    correctAnswer: 'Геометрическая',
    options: ['Арифметическая', 'Геометрическая', 'Гармоническая', 'Бесконечная']
  },
  {
    id: 'alg_prog_3',
    subject: 'algebra',
    topicId: 'progressions',
    question: 'Дана арифметическая прогрессия: 2, 5, 8... Найди 5-й член этой прогрессии.',
    correctAnswer: '14',
    options: ['11', '14', '17', '12']
  },
  {
    id: 'alg_prog_4',
    subject: 'algebra',
    topicId: 'progressions',
    question: 'Дана бесконечно убывающая геометрическая прогрессия с первым членом 4 и знаменателем 0.5. Чему равна сумма всех её членов?',
    correctAnswer: '8',
  },

  // 5. Логарифмы
  {
    id: 'alg_log_1',
    subject: 'algebra',
    topicId: 'logarithms',
    question: 'Что такое логарифм числа b по основанию a?',
    correctAnswer: 'Степень, в которую нужно возвести a',
    options: ['Корень степени a из b', 'Степень, в которую нужно возвести a', 'Произведение a и b', 'Отношение a к b']
  },
  {
    id: 'alg_log_2',
    subject: 'algebra',
    topicId: 'logarithms',
    question: 'Какое ограничение наложено на основание логарифма a?',
    correctAnswer: 'a > 0 и a ≠ 1',
    options: ['a > 0', 'a ≠ 0', 'a > 0 и a ≠ 1', 'Любое действительное число']
  },
  {
    id: 'alg_log_3',
    subject: 'algebra',
    topicId: 'logarithms',
    question: 'Вычисли логарифм: log_2(8). Чему он равен?',
    correctAnswer: '3',
    options: ['2', '3', '4', '8']
  },
  {
    id: 'alg_log_4',
    subject: 'algebra',
    topicId: 'logarithms',
    question: 'Вычисли: log_5(125) + log_3(9)',
    correctAnswer: '5',
  }
];

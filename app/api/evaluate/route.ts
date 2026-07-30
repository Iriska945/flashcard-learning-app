import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { question, correctAnswer, userAnswer, isCorrect } = await req.json();

    const apiKey = process.env.DEEPSEEK_API_KEY;
    const modelName = process.env.AI_MODEL || 'deepseek-v4-flash';

    if (!apiKey) {
      return NextResponse.json({ message: 'API key is missing' }, { status: 500 });
    }

    const prompt = `
Задание: ${question}
Ожидаемый ответ: ${correctAnswer}
Ответ ученика: ${userAnswer}

ОЧЕНЬ ВАЖНО:
1. Ты — строгий, но дружелюбный репетитор.
2. Оцени ответ ученика. Если ответ в целом правильный, верни JSON: { "isCorrect": true, "message": "Правильно! [краткая похвала]" }.
3. Если ответ неверный или ученик просит подсказку, верни JSON: { "isCorrect": false, "message": "[твоя подсказка]" }.
4. НИКОГДА не выдавай правильный ответ (Ожидаемый ответ) в подсказке. Только наводи ученика на правильную мысль.
5. НИКОГДА не упоминай, что ты ИИ или программа.
`;

    const response = await fetch('https://www.linkbus.net/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: modelName,
        messages: [
          {
            role: "system",
            content: "You are a teacher. Respond strictly in JSON containing 'isCorrect' (boolean) and 'message' (string). Never reveal the direct answer if it's wrong, only give a hint."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.3
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('DeepSeek API error:', errorText);
      return NextResponse.json({ message: 'Ошибка от ИИ (возможно, неверный API ключ)', isCorrect: false }, { status: 500 });
    }

    const data = await response.json();
    const resultContent = data.choices[0].message.content;
    
    // Пытаемся распарсить JSON, если модель вернула его
    let parsed;
    try {
      parsed = JSON.parse(resultContent);
    } catch (e) {
      // Фолбэк, если модель вернула просто текст
      parsed = { message: resultContent };
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error('Error evaluating answer:', error);
    return NextResponse.json({ message: 'Internal server error', isCorrect: false }, { status: 500 });
  }
}

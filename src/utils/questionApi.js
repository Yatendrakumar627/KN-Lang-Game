// Utility to generate quiz questions using Google Generative Language API (Gemini)
// Security: expects Vite env var VITE_GOOGLE_API_KEY. Do NOT hardcode keys.

export async function fetchGeneratedQuestions({ category = "", difficulty = "", count = 10 } = {}) {
  const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
  if (!apiKey) return null;

  // Gemini generateContent endpoint
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const sys = `You are a quiz generator. Return STRICT JSON only with an array 'questions'. Each item should be an object with fields: {category, difficulty, questionText, correctAnswer, incorrectAnswers}.
- category: one of Science, History, FunFacts unless specified otherwise.
- difficulty: Easy, Medium, or Hard as requested.
- incorrectAnswers: array of 3 plausible but wrong answers (strings).`;

  const user = `Generate ${count} multiple-choice questions.
Category: ${category || 'Any'}
Difficulty: ${difficulty || 'Mixed'}
Return ONLY JSON, no markdown code fences.`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: {
          role: 'system',
          parts: [{ text: sys }]
        },
        contents: [
          { role: 'user', parts: [{ text: user }] }
        ],
        generationConfig: {
          temperature: 0.9,
          maxOutputTokens: 1024,
        },
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Try to locate JSON in the text
    const jsonText = extractJson(text);
    if (!jsonText) return null;
    const parsed = JSON.parse(jsonText);
    const items = Array.isArray(parsed?.questions) ? parsed.questions : [];

    // Normalize shape
    return items
      .filter(q => q && q.questionText && q.correctAnswer)
      .map(q => ({
        category: q.category || category || 'General',
        difficulty: q.difficulty || difficulty || 'Medium',
        questionText: String(q.questionText),
        correctAnswer: String(q.correctAnswer),
        incorrectAnswers: Array.isArray(q.incorrectAnswers) ? q.incorrectAnswers.map(String) : [],
      }));
  } catch {
    return null;
  }
}

function extractJson(text) {
  if (!text) return '';
  // If it's pure JSON already
  try {
    JSON.parse(text);
    return text;
  } catch {}
  // Attempt to find the first {...} JSON block
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start !== -1 && end !== -1 && end > start) {
    const candidate = text.slice(start, end + 1);
    try {
      JSON.parse(candidate);
      return candidate;
    } catch {}
  }
  return '';
}

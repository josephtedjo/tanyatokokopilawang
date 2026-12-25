import { GoogleGenAI } from '@google/genai'
import { createClient } from '@supabase/supabase-js'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!
)

export async function POST(request: Request) {
    const { question } = await request.json()
    if (typeof question !== 'string' || !question.trim() || question.length > 300) {
        return Response.json({ error: 'Invalid question' }, { status: 400 })
    }

    const { data: docs, error } = await supabase.from('document').select('title, content')
    if (error) return Response.json({ error: error.message }, { status: 500 })

  const result = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: question,
    config: {
      systemInstruction: `You answer customers of Kopi Lawang in Indonesian.
Use only these documents and name the title you used.
If the answer is not there, reply with exactly UNKNOWN.
${JSON.stringify(docs)}`,
    },
  })

  let answer = result.text?.trim() ?? 'UNKNOWN'
  if (answer === 'UNKNOWN') {
    await supabase.from('unanswered').insert({ question })
    answer = 'Saya belum tahu. Saya tanyakan ke staf dulu, ya.'
  }

  return Response.json({ answer })
}
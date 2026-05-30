import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { worksheet } = await req.json()

  if (!worksheet) {
    return NextResponse.json({ error: 'No worksheet content provided' }, { status: 400 })
  }

  const prompt = `You are an expert teacher. Below is a student worksheet. Generate a complete, accurate answer key for it.

WORKSHEET:
${worksheet}

Format the answer key like this:

ANSWER KEY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PART A — Multiple Choice Answers
Q1: [Letter] — [Brief explanation why]
Q2: [Letter] — [Brief explanation why]
Q3: [Letter] — [Brief explanation why]
Q4: [Letter] — [Brief explanation why]
Q5: [Letter] — [Brief explanation why]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PART B — Fill in the Blanks Answers
1. [Answer]
2. [Answer]
3. [Answer]
4. [Answer]
5. [Answer]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PART C — Short Answer Marking Guide
Q1 (2 marks):
• Expected answer: [model answer]
• Award 1 mark for: [partial credit guidance]
• Award 2 marks for: [full credit guidance]

Q2 (3 marks):
• Expected answer: [model answer with key points]
• Key points (1 mark each): (i) [point] (ii) [point] (iii) [point]

Q3 (2 marks):
• Expected answer: [model answer]
• Award 1 mark for: [partial credit guidance]
• Award 2 marks for: [full credit guidance]

Q4 (3 marks):
• Expected answer: [model answer]
• Key points (1 mark each): (i) [point] (ii) [point] (iii) [point]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total: /20 marks

Be accurate and provide helpful marking guidance.`

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 1500,
      }),
    })

    if (!res.ok) {
      const err = await res.text()
      return NextResponse.json({ error: `Groq API error: ${err}` }, { status: 500 })
    }

    const data = await res.json()
    const content = data.choices?.[0]?.message?.content || ''
    return NextResponse.json({ content })
  } catch (err) {
    return NextResponse.json({ error: 'Failed to call Groq API' }, { status: 500 })
  }
}

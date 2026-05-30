import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { studentName, score, total, subject, topic, notes } = await req.json()

  if (!studentName || score === undefined || !total) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const percent = Math.round((score / total) * 100)
  const grade = percent >= 90 ? 'A' : percent >= 75 ? 'B' : percent >= 60 ? 'C' : percent >= 45 ? 'D' : 'F'

  const prompt = `You are a professional educator writing a personalised student progress report.

Student Details:
- Name: ${studentName}
- Subject: ${subject || 'General'}
- Topic: ${topic || 'Recent Assessment'}
- Score: ${score}/${total} (${percent}%, Grade ${grade})
- Teacher's Notes: ${notes || 'No additional notes provided'}

Write a warm, professional, and specific student report. Include:
1. A positive opening that names the student and acknowledges their effort
2. Performance summary: what they did well (specific to the topic/score)
3. Areas for improvement (specific and constructive — not harsh)
4. 2-3 concrete, actionable recommendations for improvement
5. An encouraging closing statement

Keep the tone positive and growth-focused. Use the teacher's notes to make it personal. Write 3-4 paragraphs. Do NOT use bullet points in the report — it should read as flowing professional prose.

Format exactly like:
STUDENT PROGRESS REPORT
Student: ${studentName}
Subject: ${subject || 'General'} | Score: ${score}/${total} (${percent}%) | Grade: ${grade}

[Report body — 3-4 paragraphs]

Areas for Improvement:
• [Point 1]
• [Point 2]

Recommendations:
• [Actionable recommendation 1]
• [Actionable recommendation 2]
• [Actionable recommendation 3]

[Encouraging closing line]`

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
        temperature: 0.75,
        max_tokens: 1000,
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

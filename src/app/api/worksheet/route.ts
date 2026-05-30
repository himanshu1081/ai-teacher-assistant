import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { subject, topic, grade, difficulty } = await req.json()

  if (!subject || !topic || !grade || !difficulty) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }

  const prompt = `You are an experienced teacher creating a structured educational worksheet.

Create a complete worksheet for:
- Subject: ${subject}
- Topic: ${topic}
- Grade: ${grade}
- Difficulty: ${difficulty}

Format the worksheet EXACTLY like this:

WORKSHEET: ${topic}
Subject: ${subject} | Grade: ${grade} | Difficulty: ${difficulty}
Name: _________________________ Date: _____________

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PART A — Multiple Choice Questions (5 marks)
Circle the correct answer.

1. [Question text]
   A) [option]   B) [option]   C) [option]   D) [option]

2. [Question text]
   A) [option]   B) [option]   C) [option]   D) [option]

3. [Question text]
   A) [option]   B) [option]   C) [option]   D) [option]

4. [Question text]
   A) [option]   B) [option]   C) [option]   D) [option]

5. [Question text]
   A) [option]   B) [option]   C) [option]   D) [option]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PART B — Fill in the Blanks (5 marks)
Complete each sentence with the correct word.

1. _____________ is defined as [partial definition].
2. The process of [activity] is called _____________.
3. [Scientific principle] states that _____________.
4. _____________ is responsible for [function].
5. The unit of measurement for [concept] is _____________.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PART C — Short Answer Questions (10 marks)

1. (2 marks) Explain [concept] in your own words.

   _______________________________________________
   _______________________________________________

2. (3 marks) Describe the steps involved in [process].

   _______________________________________________
   _______________________________________________
   _______________________________________________

3. (2 marks) What is the difference between [term A] and [term B]?

   _______________________________________________
   _______________________________________________

4. (3 marks) Give two real-life examples of [concept] and explain how they work.

   _______________________________________________
   _______________________________________________
   _______________________________________________

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total: /20 marks

Make all content specific and accurate to the topic. Write the actual questions — do not use placeholders. Adjust difficulty appropriately.`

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
        temperature: 0.7,
        max_tokens: 2000,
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

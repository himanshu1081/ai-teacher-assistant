# AKademy38 — AI Teacher Assistant

A Next.js web app that generates worksheets, answer keys, and student reports using **Groq AI (Llama 3)**.

## Features

| Tool | What it does | Time saved |
|------|-------------|-----------|
| 📄 Worksheet Generator | MCQs + Fill blanks + Short answers | ~45 min/worksheet |
| 🔑 Answer Key Generator | Paste worksheet → full answer key | ~30 min |
| 📊 Student Report Generator | Name + score → professional report | ~20 min/student |

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Set API key
The `.env.local` file already has the Groq API key:
```
GROQ_API_KEY=gsk_...
```

### 3. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production
```bash
npm run build
npm start
```

## Project Structure

```
src/
  app/
    page.tsx              ← Home page
    layout.tsx            ← Root layout with navbar
    globals.css           ← Global styles
    worksheet/page.tsx    ← Page 1: Worksheet Generator
    answer-key/page.tsx   ← Page 2: Answer Key Generator
    report/page.tsx       ← Page 3: Student Report Generator
    api/
      worksheet/route.ts  ← API: calls Groq for worksheet
      answer-key/route.ts ← API: calls Groq for answer key
      report/route.ts     ← API: calls Groq for student report
  components/
    NavBar.tsx            ← Navigation component
```

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + React 18
- **Styling**: Tailwind CSS + custom CSS
- **AI**: Groq API (Llama 3 8B model)
- **Language**: TypeScript

## Assignment Mapping

- **Task 1 (Workflow)**: Teacher manually creates content → enter topic → AI generates → 80% time saved
- **Task 2 (Tool Demo)**: Full working app using Claude/AI + this codebase
- **Task 3 (Resource)**: Use the Worksheet Generator with Science → Photosynthesis → Grade 7 → Medium

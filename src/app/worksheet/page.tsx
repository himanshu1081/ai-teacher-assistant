'use client'
import { useState } from 'react'

const subjects = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Physics', 'Chemistry', 'Biology', 'Economics', 'Computer Science']
const difficulties = ['Easy', 'Medium', 'Hard', 'Mixed']

export default function WorksheetPage() {
  const [form, setForm] = useState({ subject: '', topic: '', grade: '', difficulty: 'Medium' })
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = async () => {
    if (!form.subject || !form.topic || !form.grade) {
      setError('Please fill in all fields.')
      return
    }
    setError('')
    setLoading(true)
    setOutput('')

    try {
      const res = await fetch('/api/worksheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.error) { setError(data.error); return }
      setOutput(data.content)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const copy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <div className="section-header">
        <div className="section-icon">📄</div>
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#111', margin: 0 }}>Worksheet Generator</h1>
          <p style={{ fontSize: '0.85rem', color: '#888', margin: 0 }}>Generate structured worksheets with MCQs, fill-in-the-blanks, and short answers</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          {/* Subject */}
          <div>
            <label className="label">Subject</label>
            <select
              className="input-field"
              value={form.subject}
              onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
            >
              <option value="">Select subject...</option>
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Grade */}
          <div>
            <label className="label">Grade / Year</label>
            <input
              className="input-field"
              placeholder="e.g. Grade 7, Year 10, Class 8"
              value={form.grade}
              onChange={e => setForm(f => ({ ...f, grade: e.target.value }))}
            />
          </div>
        </div>

        {/* Topic */}
        <div style={{ marginBottom: '1rem' }}>
          <label className="label">Topic</label>
          <input
            className="input-field"
            placeholder="e.g. Photosynthesis, Quadratic Equations, World War I..."
            value={form.topic}
            onChange={e => setForm(f => ({ ...f, topic: e.target.value }))}
          />
        </div>

        {/* Difficulty */}
        <div style={{ marginBottom: '1.25rem' }}>
          <label className="label">Difficulty</label>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {difficulties.map(d => (
              <button
                key={d}
                onClick={() => setForm(f => ({ ...f, difficulty: d }))}
                style={{
                  padding: '0.4rem 1rem',
                  borderRadius: 8,
                  border: '1.5px solid',
                  borderColor: form.difficulty === d ? 'var(--forest)' : '#d8d8d0',
                  background: form.difficulty === d ? 'var(--forest)' : 'white',
                  color: form.difficulty === d ? 'white' : '#444',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div style={{
            background: '#fff0f0', border: '1px solid #ffd0d0', borderRadius: 8,
            padding: '0.6rem 1rem', color: '#c00', fontSize: '0.85rem', marginBottom: '1rem'
          }}>
            ⚠️ {error}
          </div>
        )}

        <button className="btn-primary" onClick={generate} disabled={loading}>
          {loading ? <><div className="spinner" /> Generating worksheet...</> : '⚡ Generate Worksheet'}
        </button>
      </div>

      {/* Output */}
      {output && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-green">✅ Worksheet ready</span>
            </div>
            <button className="copy-btn" onClick={copy}>
              {copied ? '✅ Copied!' : '📋 Copy'}
            </button>
          </div>
          <div className="output-box">{output}</div>
          <div style={{
            marginTop: '0.75rem', padding: '0.6rem 1rem', background: '#fffbe8',
            border: '1px solid #ffe08a', borderRadius: 8, fontSize: '0.8rem', color: '#7a6200'
          }}>
            💡 Tip: Copy this into Google Docs or Word to format and print for students.
          </div>
        </div>
      )}
    </div>
  )
}

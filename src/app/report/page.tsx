'use client'
import { useState } from 'react'

export default function ReportPage() {
  const [form, setForm] = useState({
    studentName: '',
    score: '',
    total: '20',
    subject: '',
    topic: '',
    notes: '',
  })
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const scoreNum = Number(form.score)
  const totalNum = Number(form.total)
  const percent = form.score && form.total ? Math.round((scoreNum / totalNum) * 100) : null
  const grade = percent !== null
    ? percent >= 90 ? 'A' : percent >= 75 ? 'B' : percent >= 60 ? 'C' : percent >= 45 ? 'D' : 'F'
    : null
  const gradeColor: Record<string, string> = { A: '#1e5c1e', B: '#185fa5', C: '#7a6200', D: '#854f0b', F: '#a32d2d' }

  const generate = async () => {
    if (!form.studentName || !form.score || !form.total) {
      setError('Please fill in student name and score.')
      return
    }
    setError('')
    setLoading(true)
    setOutput('')

    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          score: scoreNum,
          total: totalNum,
        }),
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

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }))

  return (
    <div>
      <div className="section-header">
        <div className="section-icon">📊</div>
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#111', margin: 0 }}>Student Report Generator</h1>
          <p style={{ fontSize: '0.85rem', color: '#888', margin: 0 }}>Create personalised, professional student progress reports in seconds</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        {/* Row 1: Name */}
        <div style={{ marginBottom: '1rem' }}>
          <label className="label">Student Name</label>
          <input className="input-field" placeholder="e.g. Rahul Sharma" value={form.studentName} onChange={set('studentName')} />
        </div>

        {/* Row 2: Subject & Topic */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label className="label">Subject</label>
            <input className="input-field" placeholder="e.g. Science" value={form.subject} onChange={set('subject')} />
          </div>
          <div>
            <label className="label">Topic / Assessment</label>
            <input className="input-field" placeholder="e.g. Photosynthesis Quiz" value={form.topic} onChange={set('topic')} />
          </div>
        </div>

        {/* Row 3: Score */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem', alignItems: 'end' }}>
          <div>
            <label className="label">Score</label>
            <input
              className="input-field"
              type="number"
              placeholder="e.g. 16"
              min="0"
              value={form.score}
              onChange={set('score')}
            />
          </div>
          <div>
            <label className="label">Out of (Total)</label>
            <input
              className="input-field"
              type="number"
              placeholder="e.g. 20"
              min="1"
              value={form.total}
              onChange={set('total')}
            />
          </div>
          <div>
            {percent !== null && (
              <div style={{
                background: '#f8f8f8',
                border: '1.5px solid #e8e8e0',
                borderRadius: 10,
                padding: '0.7rem 1rem',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: grade ? gradeColor[grade] : '#333' }}>
                  {percent}%
                </div>
                <div style={{ fontSize: '0.75rem', color: '#888' }}>Grade {grade}</div>
              </div>
            )}
          </div>
        </div>

        {/* Notes */}
        <div style={{ marginBottom: '1.25rem' }}>
          <label className="label">Teacher Notes (optional)</label>
          <textarea
            className="input-field"
            style={{ height: 90, resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.6 }}
            placeholder="e.g. Good understanding of the light reactions. Struggled with the Calvin cycle. Very enthusiastic in class discussions."
            value={form.notes}
            onChange={set('notes')}
          />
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
          {loading ? <><div className="spinner" /> Writing report...</> : '📊 Generate Report'}
        </button>
      </div>

      {/* Output */}
      {output && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span className="badge badge-green">✅ Report ready for {form.studentName}</span>
            <button className="copy-btn" onClick={copy}>{copied ? '✅ Copied!' : '📋 Copy'}</button>
          </div>
          <div className="output-box" style={{ fontFamily: 'Georgia, serif', lineHeight: 1.8 }}>{output}</div>
          <div style={{
            marginTop: '0.75rem', padding: '0.6rem 1rem', background: '#fffbe8',
            border: '1px solid #ffe08a', borderRadius: 8, fontSize: '0.8rem', color: '#7a6200'
          }}>
            💡 Tip: Copy into an email or report card. Always review and personalise before sending to parents.
          </div>
        </div>
      )}
    </div>
  )
}

'use client'
import { useState } from 'react'

export default function AnswerKeyPage() {
  const [worksheet, setWorksheet] = useState('')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = async () => {
    if (!worksheet.trim()) {
      setError('Please paste worksheet content first.')
      return
    }
    setError('')
    setLoading(true)
    setOutput('')

    try {
      const res = await fetch('/api/answer-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ worksheet }),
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
        <div className="section-icon">🔑</div>
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#111', margin: 0 }}>Answer Key Generator</h1>
          <p style={{ fontSize: '0.85rem', color: '#888', margin: 0 }}>Paste any worksheet and get a complete answer key with marking guidance</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div style={{ marginBottom: '1.25rem' }}>
          <label className="label">Paste Worksheet Content</label>
          <textarea
            className="input-field"
            style={{ height: 260, resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.6 }}
            placeholder="Paste your worksheet here — questions, fill-in-the-blanks, MCQs, etc.

Example:
PART A - MCQs
1. Which gas do plants absorb during photosynthesis?
   A) Oxygen   B) Carbon dioxide   C) Nitrogen   D) Hydrogen

PART B - Fill in the blanks
1. The green pigment in plants is called _____________."
            value={worksheet}
            onChange={e => setWorksheet(e.target.value)}
          />
          <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#aaa', marginTop: '0.3rem' }}>
            {worksheet.length} characters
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

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button className="btn-primary" onClick={generate} disabled={loading}>
            {loading ? <><div className="spinner" /> Generating answers...</> : '🔑 Generate Answer Key'}
          </button>
          {worksheet && (
            <button onClick={() => setWorksheet('')} style={{
              padding: '0.75rem 1rem', borderRadius: 10, border: '1.5px solid #d8d8d0',
              background: 'white', color: '#666', cursor: 'pointer', fontSize: '0.875rem'
            }}>
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Output */}
      {output && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span className="badge badge-green">✅ Answer key ready</span>
            <button className="copy-btn" onClick={copy}>{copied ? '✅ Copied!' : '📋 Copy'}</button>
          </div>
          <div className="output-box">{output}</div>
          <div style={{
            marginTop: '0.75rem', padding: '0.6rem 1rem', background: '#e8f5e8',
            border: '1px solid #b0d9b0', borderRadius: 8, fontSize: '0.8rem', color: '#1e5c1e'
          }}>
            🔒 Keep this answer key private — teacher use only.
          </div>
        </div>
      )}
    </div>
  )
}

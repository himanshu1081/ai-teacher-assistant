import Link from 'next/link'

const features = [
  {
    href: '/worksheet',
    icon: '📄',
    title: 'Worksheet Generator',
    desc: 'Create structured worksheets with MCQs, fill-in-the-blanks, and short answer questions for any subject and grade.',
    time: 'Saves ~45 min per worksheet',
    color: '#e8f5e8',
    border: '#b0d9b0',
  },
  {
    href: '/answer-key',
    icon: '🔑',
    title: 'Answer Key Generator',
    desc: 'Paste any worksheet and instantly get a complete answer key with clear, concise answers.',
    time: 'Saves ~30 min per answer key',
    color: '#e8f0fa',
    border: '#b0c8f0',
  },
  {
    href: '/report',
    icon: '📊',
    title: 'Student Report Generator',
    desc: 'Turn quiz scores and teacher notes into polished, personalised student progress reports.',
    time: 'Saves ~20 min per student',
    color: '#faf0e8',
    border: '#f0d0b0',
  },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <div style={{ textAlign: 'center', padding: '3rem 0 2.5rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'var(--forest-light)',
          color: 'var(--forest)',
          padding: '0.35rem 1rem',
          borderRadius: 999,
          fontSize: '0.8rem',
          fontWeight: 600,
          marginBottom: '1.25rem',
        }}>
          ✨ Powered by Groq AI (Llama 3)
        </div>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 800,
          color: '#111',
          lineHeight: 1.15,
          marginBottom: '1rem',
        }}>
          Your AI Teaching<br />
          <span style={{ color: 'var(--forest)' }}>Operations System</span>
        </h1>
        <p style={{
          fontSize: '1.1rem',
          color: '#555',
          maxWidth: 500,
          margin: '0 auto 2rem',
          lineHeight: 1.6,
        }}>
          Generate worksheets, answer keys, and student reports in seconds — not hours. Built for AKademy38 educators.
        </p>

        {/* Stats row */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2.5rem',
          marginBottom: '3rem',
        }}>
          {[
            { n: '80%', label: 'Time saved' },
            { n: '3', label: 'Core tools' },
            { n: '∞', label: 'Subjects & grades' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--forest)' }}>{stat.n}</div>
              <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '0.1rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature cards */}
      <div style={{ display: 'grid', gap: '1.25rem' }}>
        {features.map(f => (
          <Link key={f.href} href={f.href} style={{ textDecoration: 'none' }}>
            <div style={{
              background: 'white',
              border: `1.5px solid ${f.border}`,
              borderRadius: 16,
              padding: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}
            className="hover:shadow-md"
            >
              <div style={{
                width: 56,
                height: 56,
                background: f.color,
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.6rem',
                flexShrink: 0,
              }}>
                {f.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: '#111', marginBottom: '0.3rem' }}>
                  {f.title}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.5 }}>
                  {f.desc}
                </div>
              </div>
              <div style={{
                flexShrink: 0,
                background: f.color,
                border: `1px solid ${f.border}`,
                borderRadius: 999,
                padding: '0.3rem 0.85rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#444',
                whiteSpace: 'nowrap',
              }}>
                {f.time}
              </div>
              <div style={{ color: '#bbb', fontSize: '1.2rem', flexShrink: 0 }}>→</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Workflow diagram */}
      <div className="card" style={{ marginTop: '2.5rem', padding: '2rem' }}>
        <h2 style={{ fontWeight: 700, fontSize: '1rem', color: '#333', marginBottom: '1.25rem' }}>
          AI Workflow — How it works
        </h2>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
          fontSize: '0.875rem',
        }}>
          {[
            { label: 'Teacher enters topic', icon: '✏️' },
            { label: 'Groq AI generates', icon: '⚡' },
            { label: 'Review & copy', icon: '✅' },
            { label: 'Use in class', icon: '🏫' },
          ].map((step, i) => (
            <>
              <div key={step.label} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'var(--forest-light)',
                border: '1px solid #b0d9b0',
                borderRadius: 10,
                padding: '0.5rem 0.9rem',
                fontWeight: 500,
                color: 'var(--forest-dark)',
              }}>
                <span>{step.icon}</span> {step.label}
              </div>
              {i < 3 && <span style={{ color: '#aaa', fontWeight: 700 }}>→</span>}
            </>
          ))}
        </div>
        <div style={{
          marginTop: '1rem',
          padding: '0.75rem 1rem',
          background: '#fffbe8',
          border: '1px solid #ffe08a',
          borderRadius: 10,
          fontSize: '0.85rem',
          color: '#7a6200',
        }}>
          ⏱️ Traditional manual process: <strong>2–3 hours</strong> → With AI: <strong>under 2 minutes</strong>
        </div>
      </div>
    </div>
  )
}

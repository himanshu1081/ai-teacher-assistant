'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: '🏠 Home' },
  { href: '/worksheet', label: '📄 Worksheet' },
  { href: '/answer-key', label: '🔑 Answer Key' },
  { href: '/report', label: '📊 Report' },
]

export default function NavBar() {
  const pathname = usePathname()

  return (
    <nav style={{
      background: 'white',
      borderBottom: '1px solid #e8e8e2',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      <div style={{
        maxWidth: 860,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 60,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            width: 34,
            height: 34,
            background: 'var(--forest)',
            borderRadius: 9,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '1.1rem',
          }}>🌳</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--forest)', lineHeight: 1 }}>AKademy38</div>
            <div style={{ fontSize: '0.7rem', color: '#888', lineHeight: 1.2 }}>AI Teacher Assistant</div>
          </div>
        </div>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: '0.25rem' }}>
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

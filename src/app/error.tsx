'use client'

import Link from 'next/link'

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="wrap" style={{ paddingBlock: '96px', textAlign: 'center', maxWidth: '640px' }}>
      <p style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--violet-dark)', marginBottom: '12px' }}>
        Something went wrong
      </p>
      <h1 style={{ marginBottom: '16px' }}>We couldn’t load this page</h1>
      <p style={{ marginBottom: '32px', color: 'var(--text)' }}>
        An unexpected error occurred while displaying this page. You can try again or head back to the homepage.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px' }}>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            padding: '12px 24px',
            border: 0,
            borderRadius: '999px',
            background: 'linear-gradient(135deg, #408ee3 0%, #7a4ee6 100%)',
            color: '#fff',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
        <Link
          href="/"
          style={{
            padding: '12px 24px',
            borderRadius: '999px',
            border: '1px solid var(--line)',
            color: 'var(--navy)',
            fontWeight: 700,
            textDecoration: 'none',
          }}
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}

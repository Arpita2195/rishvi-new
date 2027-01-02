'use client'

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif', color: '#20223d', background: '#f8f6fe' }}>
        <main style={{ maxWidth: '560px', margin: '0 auto', padding: '96px 24px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '12px' }}>Something went wrong</h1>
          <p style={{ color: '#4b4e6d', lineHeight: 1.6, marginBottom: '28px' }}>
            We hit an unexpected error loading the site. Please try again.
          </p>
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
            Reload page
          </button>
        </main>
      </body>
    </html>
  )
}

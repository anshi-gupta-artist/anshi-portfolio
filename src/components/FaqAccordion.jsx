export default function FaqAccordion({ faqs, idPrefix = 'faq', headingId }) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null

  return (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      {faqs.map(({ question, answer }, index) => (
        <details
          key={`${idPrefix}-${question}`}
          id={`${idPrefix}-${index + 1}`}
          style={{
            borderTop: '1px solid var(--color-border)',
            borderBottom: '1px solid var(--color-border)',
            background: 'rgba(255,255,255,0.35)',
          }}
        >
          <summary
            aria-describedby={headingId}
            style={{
              cursor: 'pointer',
              minHeight: '56px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              padding: '1rem 1.25rem',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: 'var(--color-text)',
              listStyle: 'none',
            }}
          >
            <span>{question}</span>
            <span
              className="faq-toggle"
              aria-hidden="true"
              style={{ color: 'var(--color-gold)', fontSize: '1.25rem', lineHeight: 1 }}
            />
          </summary>
          <p
            style={{
              padding: '0 1.25rem 1.25rem',
              maxWidth: '72ch',
              fontFamily: 'var(--font-sans)',
              color: 'var(--color-text-muted)',
            }}
          >
            {answer}
          </p>
        </details>
      ))}
    </div>
  )
}

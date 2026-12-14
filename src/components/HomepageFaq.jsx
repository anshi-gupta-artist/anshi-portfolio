import Container from './Container'
import FaqAccordion from './FaqAccordion'
import { homepageFaqs } from '../data/faqs'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homepageFaqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}

export default function HomepageFaq() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
        }}
      />
      <section
      className="section-py"
      aria-labelledby="homepage-faq-heading"
      style={{ background: 'var(--color-white)' }}
    >
      <Container>
        <div style={{ maxWidth: '820px' }}>
          <p
            style={{
              color: 'var(--color-gold)',
              textTransform: 'uppercase',
              letterSpacing: '0.18em',
              fontSize: '0.68rem',
              marginBottom: '1rem',
            }}
          >
            Frequently asked questions
          </p>
          <h2 id="homepage-faq-heading">About Anshi Gupta</h2>
          <div style={{ marginTop: '2rem' }}>
            <FaqAccordion faqs={homepageFaqs} idPrefix="homepage-faq" headingId="homepage-faq-heading" />
          </div>
        </div>
      </Container>
      </section>
    </>
  )
}

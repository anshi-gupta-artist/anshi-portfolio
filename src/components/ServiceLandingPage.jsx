import Container from './Container'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import Seo from './Seo'
import { brand, contactDetails, regionalServiceAreas, siteUrl } from '../data/siteConfig'
import { getLandingPage } from '../data/landingPages'
import FaqAccordion from './FaqAccordion'

export default function ServiceLandingPage({ pathname }) {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  const page = getLandingPage(normalized)
  if (!page) return null
  const faqSlug = normalized.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-')
  const faqHeadingId = `${faqSlug}-faq-heading`
  const faqIdPrefix = `${faqSlug}-faq`

  const canonical = `${siteUrl}${normalized.slice(1)}/`
  const ogImage = `${siteUrl}images/hero/hero-main-desktop.jpg`

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: page.h1, item: canonical },
    ],
  }
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.h1,
    description: page.description,
    url: canonical,
    provider: {
      '@type': 'Person',
      name: brand.name,
      url: siteUrl,
    },
    areaServed: [regionalServiceAreas.primary, ...regionalServiceAreas.nearby]
      .map(({ city, region, country }) => ({
        '@type': 'Place',
        name: city,
        address: {
          '@type': 'PostalAddress',
          addressLocality: city,
          addressRegion: region,
          addressCountry: country,
        },
      })),
  }
  const faqSchema = page.faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: page.faq.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer,
          },
        })),
      }
    : null

  return (
    <>
      <Seo
        title={page.title}
        description={page.description}
        canonical={canonical}
        ogImage={ogImage}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c'),
        }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c'),
          }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, '\\u003c'),
        }}
      />
      <Navbar />
      <main id="main-content" style={{ background: 'var(--color-ivory)', flex: 1 }}>
        <section
          style={{
            background: 'var(--color-dark)',
            padding: 'clamp(8rem, 14vw, 11rem) 0 clamp(4rem, 8vw, 7rem)',
            color: 'var(--color-ivory)',
          }}
        >
          <Container>
            <p style={{ color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '0.18em', fontSize: '0.68rem' }}>
              {page.eyebrow}
            </p>
            <h1 style={{ color: 'var(--color-ivory)', maxWidth: '900px', marginTop: '1rem' }}>{page.h1}</h1>
            <p style={{ color: 'rgba(245,240,232,0.72)', maxWidth: '720px', marginTop: '1.5rem', fontSize: '1.05rem' }}>
              {page.intro}
            </p>
            <a
              href="#contact"
              style={{
                display: 'inline-flex',
                minHeight: '48px',
                alignItems: 'center',
                marginTop: '2rem',
                padding: '0.75rem 1.25rem',
                background: 'var(--color-gold)',
                color: 'var(--color-dark)',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                fontSize: '0.72rem',
              }}
            >
              Send an enquiry
            </a>
          </Container>
        </section>

        <section id="contact" className="section-py">
          <Container>
            <div style={{ maxWidth: '820px', marginBottom: '3rem' }}>
              <h2>Choreography details</h2>
              {page.sections.map(([heading, copy]) => (
                <article key={heading} style={{ marginTop: '2rem' }}>
                  <h3>{heading}</h3>
                  <p style={{ marginTop: '0.75rem' }}>{copy}</p>
                </article>
              ))}
            </div>

            <div style={{ maxWidth: '820px', borderTop: '1px solid var(--color-border)', paddingTop: '2rem' }}>
              <h2 id={faqHeadingId}>Frequently asked questions</h2>
              <div style={{ marginTop: '1.5rem' }}>
                <FaqAccordion
                  faqs={(page.faq || []).map(([question, answer]) => ({ question, answer }))}
                  idPrefix={faqIdPrefix}
                  headingId={faqHeadingId}
                />
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2rem' }}>
              <h2>Book Anshi Gupta</h2>
              <p style={{ maxWidth: '680px', marginTop: '1rem' }}>
                {regionalServiceAreas.description}
              </p>
              {contactDetails.email && (
                <a href={`mailto:${contactDetails.email}`} style={{ display: 'inline-block', marginTop: '1.25rem', color: 'var(--color-burgundy)', fontWeight: 600 }}>
                  Email {brand.name}
                </a>
              )}
              {contactDetails.whatsappNumber && (
                <a
                  href={`https://wa.me/${contactDetails.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${brand.name}, I would like to enquire about ${page.h1}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-block', marginTop: '0.75rem', marginLeft: '1.25rem', color: 'var(--color-burgundy)', fontWeight: 600 }}
                >
                  WhatsApp enquiry
                </a>
              )}
            </div>

            <nav aria-label="Related pages" style={{ marginTop: '3rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a href="/" style={{ textDecoration: 'underline' }}>Homepage</a>
              <a href="/wedding-choreographer-bhopal/" style={{ textDecoration: 'underline' }}>Wedding choreography</a>
              <a href="/sangeet-choreographer-bhopal/" style={{ textDecoration: 'underline' }}>Sangeet choreography</a>
              <a href="/school-event-choreographer/" style={{ textDecoration: 'underline' }}>School events</a>
              <a href="/haldi-mehendi-choreography/" style={{ textDecoration: 'underline' }}>Haldi and Mehendi</a>
              <a href="/bride-groom-entry-choreography/" style={{ textDecoration: 'underline' }}>Wedding entries</a>
              <a href="/dance-classes-bhopal/" style={{ textDecoration: 'underline' }}>Dance classes in Bhopal</a>
            </nav>
          </Container>
        </section>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  )
}

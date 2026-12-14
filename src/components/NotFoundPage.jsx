import Container from './Container'
import Footer from './Footer'
import Navbar from './Navbar'
import Seo from './Seo'
import { siteUrl } from '../data/siteConfig'

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found | Anshi Gupta"
        description="The requested page could not be found. Explore Anshi Gupta's dance choreography services."
        canonical={`${siteUrl}`}
        noindex
      />
      <Navbar />
      <main id="main-content" style={{ flex: 1, background: 'var(--color-ivory)' }}>
        <section className="section-py" style={{ minHeight: '65vh', display: 'grid', alignItems: 'center' }}>
          <Container>
            <p style={{ color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '0.18em', fontSize: '0.68rem' }}>404</p>
            <h1 style={{ marginTop: '1rem' }}>Page not found</h1>
            <p style={{ marginTop: '1.25rem', maxWidth: '560px' }}>
              The page may have moved or the address may be incorrect. Return to the homepage or explore the available choreography services.
            </p>
            <a href="/" style={{ display: 'inline-flex', minHeight: '48px', alignItems: 'center', marginTop: '2rem', textDecoration: 'underline' }}>
              Return to homepage
            </a>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  )
}

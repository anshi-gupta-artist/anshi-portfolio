import Container from './Container'
import { getLandingPage } from '../data/landingPages'

const FOOTER_LINKS = [
  { label: 'Wedding',      href: '/wedding-choreographer-bhopal' },
  { label: 'Sangeet',      href: '/sangeet-choreographer-bhopal' },
  { label: 'Bhopal',       href: '/choreographer-bhopal' },
  { label: 'Dance Classes', href: '/dance-classes-bhopal' },
  { label: 'About',        href: '/#about' },
  { label: 'Dance Styles', href: '/#dance-styles' },
  { label: 'Services',     href: '/#services' },
  { label: 'Contact',      href: '/#contact' },
]

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const pathname = window.location.pathname
  const isPortfolioPage = pathname === '/' || Boolean(getLandingPage(pathname))

  return (
    <footer
      role="contentinfo"
      style={{
        backgroundColor: 'var(--color-dark)',
        borderTop: '1px solid rgba(222,215,206,0.1)',
        paddingBlock: '3rem',
      }}
    >
      <Container>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.5rem',
              fontWeight: 400,
              color: 'var(--color-ivory)',
              letterSpacing: '0.04em',
            }}
          >
            Anshi Gupta
          </span>

          <nav aria-label="Footer navigation">
            <ul
              role="list"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.5rem',
                listStyle: 'none',
                justifyContent: 'center',
              }}
            >
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={isPortfolioPage && href.startsWith('/#') ? href.slice(1) : href}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: '44px',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.72rem',
                      fontWeight: 500,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'rgba(245,240,232,0.5)',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={e => (e.target.style.color = 'var(--color-gold)')}
                    onMouseLeave={e => (e.target.style.color = 'rgba(245,240,232,0.5)')}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              color: 'rgba(245,240,232,0.3)',
              letterSpacing: '0.06em',
            }}
          >
            © {CURRENT_YEAR} Anshi Gupta. All rights reserved.
          </span>
        </div>
      </Container>
    </footer>
  )
}

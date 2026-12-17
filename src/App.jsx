import Navbar       from './components/Navbar'
import Footer       from './components/Footer'
import ScrollToTop  from './components/ScrollToTop'
import StructuredData from './components/StructuredData'

import Hero         from './sections/Hero'
import About        from './sections/About'
import Services     from './sections/Services'
import DanceStyles  from './sections/DanceStyles'
import ClientTestimonials from './sections/ClientTestimonials'
import PhotoGallery from './sections/PhotoGallery'
import Contact      from './sections/Contact'
import HomepageFaq  from './components/HomepageFaq'
import Seo from './components/Seo'
import NotFoundPage from './components/NotFoundPage'
import { siteUrl } from './data/siteConfig'
import { getLandingPage } from './data/landingPages'

const homepageTitle = 'Anshi Gupta | Choreographer, Dance Artist & Dance Classes'
const homepageDescription =
  "Explore Anshi Gupta's choreography portfolio, wedding and Sangeet performances, institutional events, bride and groom entries and dance classes in Bhopal."

export default function App() {
  const pathname = window.location.pathname
  const landingPage = getLandingPage(pathname)

  if (!landingPage && pathname !== '/' && pathname !== '') {
    return <NotFoundPage />
  }

  const route = pathname.replace(/^\/+|\/+$/g, '')
  const canonical = landingPage ? `${siteUrl}${route}/` : siteUrl

  return (
    <>
      <Seo
        title={landingPage?.title || homepageTitle}
        description={landingPage?.description || homepageDescription}
        canonical={canonical}
        ogImage={`${siteUrl}images/hero/hero-main-desktop.jpg`}
      />
      <StructuredData />
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <DanceStyles />
        <ClientTestimonials />
        <PhotoGallery />
        <HomepageFaq />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  )
}

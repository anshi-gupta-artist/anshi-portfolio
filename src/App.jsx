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

export default function App() {
  return (
    <>
      <StructuredData />
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <DanceStyles />
        <ClientTestimonials />
        <PhotoGallery />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </>
  )
}

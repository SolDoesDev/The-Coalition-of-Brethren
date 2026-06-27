import Nav from './components/Nav'
import Hero from './components/Hero'
import Foundation from './components/Foundation'
import About from './components/About'
import Activities from './components/Activities'
import Gallery from './components/Gallery'
import Events from './components/Events'
import Join from './components/Join'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

export default function App() {
  return (
    <div style={{ overflowX: 'hidden' }}>
      <Nav />
      <Hero />
      <Foundation />
      <About />
      <Activities />
      <Gallery />
      <Events />
      <Join />
      <Newsletter />
      <Footer />
      <BackToTop />
    </div>
  )
}

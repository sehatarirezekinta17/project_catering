import './styles/global.css'
import './App.css'

import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Services from './components/Services/Services'
// import Packages from './components/Packages/Packages'
import Gallery from './components/Gallery/Gallery'
import Menu from './components/Menu/Menu'
import Testimonial from './components/Testimonial/Testimonial'
import FAQ from './components/FAQ/FAQ'
import Contact from './components/Contact/Contact'
import Map from './components/Map/Map'
import Footer from './components/Footer/Footer'
import FloatingWhatsapp from './components/FloatingWhatsapp/FloatingWhatsapp'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        {/* <Packages /> */}
        <Gallery />
        <Menu />
        <Testimonial />
        <FAQ />
        <Contact />
        <Map />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </div>
  )
}

export default App


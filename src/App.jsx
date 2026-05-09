import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Locations from './components/Locations.jsx'
import Booking from './components/Booking.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFAB from './components/WhatsAppFAB.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Locations />
        <Booking />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  )
}

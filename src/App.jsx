import { MotionConfig } from 'framer-motion'
import Butterflies from './components/Butterflies'
import Butterfly from './components/Butterfly'
import SectionNav from './components/SectionNav'
import Hero from './sections/Hero'
import About from './sections/About'
import Gallery from './sections/Gallery'
import Family from './sections/Family'
import EventDetails, { Rsvp } from './sections/EventDetails'
import Lanterns from './sections/Lanterns'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Butterflies />
      <SectionNav />
      <Hero />
      <About />
      <Gallery />
      <Family />
      <EventDetails />
      <Lanterns />
      <Rsvp />
      <Footer />
    </MotionConfig>
  )
}

function Footer() {
  return (
    <footer className="relative z-10 bg-mist py-16 md:py-20">
      <div className="text-center">
        <Butterfly className="mx-auto w-9 text-iris/65" />
        <p className="mt-6 font-display text-base italic text-aubergine sm:text-lg">
          Made with love for Mom.
        </p>
        <p className="mt-1 font-display text-base italic text-aubergine sm:text-lg">
          Hosted by Kayla &amp; Tanner.
        </p>
      </div>
    </footer>
  )
}

import { ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'
import Container from '../components/Container'
import heroBg from '../assets/gallery/IMG_7220.jpeg'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-mist to-lilac py-24 sm:py-28"
    >
      <motion.img
        src={heroBg}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ivory/55 via-ivory/20 to-lilac/90"
      />
      <Container>
        <div className="flex flex-col items-center text-center [text-shadow:0_0_14px_rgb(251_247_242_/_0.95),0_0_6px_rgb(251_247_242_/_0.9)]">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.32em] text-aubergine sm:text-sm">
            We invite you to celebrate
          </p>

          <h1 className="relative z-10 mt-8 max-w-5xl text-balance font-script text-6xl font-normal leading-[1] tracking-wide text-aubergine [-webkit-text-stroke:0.25px_currentColor] [text-shadow:0_0_26px_rgb(251_247_242_/_0.98),0_0_16px_rgb(251_247_242_/_0.95),0_0_8px_rgb(251_247_242_/_0.92),0_2px_4px_rgb(0_0_0_/_0.1)] sm:mt-10 sm:text-7xl md:text-8xl lg:text-[8.5rem]">
            Jennifer Leigh Geisleman
          </h1>

          <p className="mt-5 font-display text-3xl italic text-aubergine sm:text-4xl md:text-5xl">
            Jen
          </p>

          <p className="mt-6 font-sans text-sm font-medium tracking-[0.18em] text-aubergine sm:text-base">
            March 7, 1971 &mdash; June 4, 2025
          </p>

          {/* TODO: tagline alternates — swap above as desired:
                - "Mother, sister, daughter, friend — all in, always."
                - "She showed up. For everyone. Every time."
                - "She held us all together."
          */}
          <p className="mt-10 font-sans text-base font-medium text-aubergine sm:text-lg">
            She loved hard, laughed loud, and never missed a thing.
          </p>

          <a
            href="#event-details"
            className="group mt-12 inline-flex items-center gap-2 rounded-full border border-royal/50 bg-white/40 px-8 py-3.5 font-sans text-sm font-medium tracking-wide text-royal backdrop-blur-sm transition-all duration-300 hover:border-royal hover:bg-royal hover:text-ivory hover:shadow-lg hover:shadow-royal/15 sm:text-base"
          >
            View the Invitation
            <ChevronDown
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </Container>
    </section>
  )
}

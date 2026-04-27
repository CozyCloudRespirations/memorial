import { ChevronDown } from 'lucide-react'
import Container from '../components/Container'
import Hydrangea from '../components/Hydrangea'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-mist to-ivory py-24 sm:py-28"
    >
      <Container>
        <div className="flex flex-col items-center text-center">
          <p className="font-sans text-xs uppercase tracking-[0.32em] text-aubergine/85 sm:text-sm">
            We invite you to celebrate
          </p>

          <div className="relative mt-8 sm:mt-10">
            {/* Glass hydrangea decorations framing the name. Different sizes
                + animation delays so the two blooms breathe out of sync. */}
            <Hydrangea
              className="pointer-events-none absolute -left-8 -top-16 w-36 opacity-55 sm:-left-16 sm:-top-20 sm:w-48 md:-left-24 md:-top-24 md:w-60 lg:-left-32 lg:-top-28 lg:w-72"
              style={{ animationDuration: '8.5s' }}
            />
            <Hydrangea
              className="pointer-events-none absolute -bottom-16 -right-8 w-32 opacity-55 sm:-bottom-20 sm:-right-16 sm:w-44 md:-bottom-24 md:-right-24 md:w-56 lg:-bottom-28 lg:-right-32 lg:w-64"
              style={{ animationDuration: '10s', animationDelay: '-3.2s' }}
            />

            <h1 className="relative z-10 max-w-3xl text-balance font-display text-4xl font-normal leading-[1.1] tracking-wide text-aubergine [text-shadow:0_0_18px_rgb(251_247_242_/_0.95),0_0_8px_rgb(251_247_242_/_0.85)] sm:text-5xl md:text-6xl lg:text-7xl">
              Jennifer Leigh Geisleman
            </h1>
          </div>

          <p className="mt-5 font-display text-3xl italic text-royal sm:text-4xl md:text-5xl">
            Jen
          </p>

          <p className="mt-6 font-sans text-sm tracking-[0.18em] text-aubergine/70 sm:text-base">
            March 7, 1971 &mdash; June 4, 2025
          </p>

          {/* TODO: tagline alternates — swap above as desired:
                - "Mother, sister, daughter, friend — all in, always."
                - "She showed up. For everyone. Every time."
                - "She held us all together."
          */}
          <p className="mt-10 font-sans text-base text-aubergine/80 sm:text-lg">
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

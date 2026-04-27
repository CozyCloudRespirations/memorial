import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'

// ---------------------------------------------------------------------------
// Copy
// ---------------------------------------------------------------------------

const EYEBROW = 'An Evening Ritual'
const TITLE = 'When the Sun Sets'

const P1 =
  'When evening comes, we’ll light lanterns at the water’s edge — one for each of us, one for her.'
const P2 = 'Stay for sunset. It was always her hour.'

const DETAIL =
  'Lanterns will be provided. Write a memory, a wish, a name — anything you’d like to send up with hers.'

// ---------------------------------------------------------------------------

export default function Lanterns() {
  return (
    <section
      id="lanterns"
      className="bg-gradient-to-b from-mist to-lilac py-24 md:py-32"
    >
      <Container>
        <SectionHeading eyebrow={EYEBROW} title={TITLE} tone="aubergine" />

        <div className="mx-auto mt-12 max-w-2xl space-y-6 text-center font-display text-xl italic leading-relaxed text-aubergine sm:text-2xl md:mt-14 md:text-3xl">
          <p>{P1}</p>
          <p>{P2}</p>
        </div>

        <p className="mx-auto mt-10 max-w-md text-center font-sans text-base leading-relaxed text-aubergine/85 sm:text-lg md:mt-12">
          {DETAIL}
        </p>
      </Container>
    </section>
  )
}

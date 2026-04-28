import { Fragment } from 'react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Butterfly from '../components/Butterfly'

// ---------------------------------------------------------------------------
// Copy
// ---------------------------------------------------------------------------

const EYEBROW = 'The Loves of Her Life'
const TITLE = 'Her People'
const INTRO =
  'She measured her life in the people she loved. There were a lot of them.'
const CLOSING = 'She’d want us all in one room.'

// ---------------------------------------------------------------------------
// Family — edit names here. Each tier carries either a `names` array (joined
// with gold middle dots) or a `text` string (rendered as one line). Setting
// `emphasis: true` lifts the tier into a soft lavender card with a butterfly
// above — reserved for the final tier so the section builds toward it.
// ---------------------------------------------------------------------------

const FAMILY_TIERS = [
  {
    label: 'Her Mama',
    text: 'Jeannine, with David by her side',
  },
  {
    label: 'Her Brothers and Sisters',
    names: ['Nikki', 'Tera', 'Aaron'],
  },
  {
    label: 'Her Kids',
    names: ['Kayla', 'Tanner'],
  },
  {
    label: 'Her Nine',
    names: [
      'Lily',
      'Oliver',
      'Adelyn',
      'Alylah',
      'Jonah',
      'Grasyn',
      'Averie',
      'Wynter',
      'Garett',
    ],
    emphasis: true,
  },
]

// ---------------------------------------------------------------------------

function NameList({ names }) {
  return (
    <>
      {names.map((name, i) => {
        const isLast = i === names.length - 1
        return (
          <Fragment key={name}>
            <span className="whitespace-nowrap">
              {name}
              {!isLast && (
                <span className="text-gold/80" aria-hidden="true">
                  {' ·'}
                </span>
              )}
            </span>
            {!isLast && ' '}
          </Fragment>
        )
      })}
    </>
  )
}

function Tier({ label, names, text, emphasis = false }) {
  if (emphasis) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl bg-lavender/60 px-6 py-14 text-center ring-1 ring-aubergine/10 shadow-xl shadow-aubergine/20 sm:px-12 sm:py-16">
        <Butterfly className="mx-auto w-14 text-iris/70" />

        <p className="mt-5 font-sans text-xs uppercase tracking-[0.32em] text-aubergine/85 sm:text-sm">
          The Light of Her Life
        </p>

        <p className="mt-3 font-display text-lg italic tracking-wide text-aubergine sm:text-xl md:text-2xl">
          {label}
        </p>

        <div
          className="mx-auto mt-6 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span className="block h-px w-12 bg-gold/70" />
          <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="block h-px w-12 bg-gold/70" />
        </div>

        <p className="mt-7 text-balance font-display text-3xl font-normal leading-relaxed text-aubergine sm:text-4xl md:text-5xl">
          {text ?? <NameList names={names} />}
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="font-display text-base italic tracking-wide text-aubergine/85 sm:text-lg">
        {label}
      </p>

      <p className="mt-4 text-balance font-display text-xl font-normal leading-snug text-aubergine sm:text-2xl md:text-3xl">
        {text ?? <NameList names={names} />}
      </p>
    </div>
  )
}

export default function Family() {
  return (
    <section id="family" className="bg-gradient-to-b from-lilac via-lavender/40 to-lilac py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow={EYEBROW} title={TITLE} tone="aubergine" />

        <p className="mx-auto mt-8 max-w-2xl text-center font-sans text-base italic text-aubergine/85 sm:text-lg">
          {INTRO}
        </p>

        <div className="mt-16 space-y-12 md:mt-20 md:space-y-16">
          {FAMILY_TIERS.map((tier) => (
            <Tier key={tier.label} {...tier} />
          ))}
        </div>

        <p className="mt-16 text-center font-display text-lg italic text-aubergine/85 md:mt-20">
          {CLOSING}
        </p>
      </Container>
    </section>
  )
}

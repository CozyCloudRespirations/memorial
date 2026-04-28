import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Butterfly from '../components/Butterfly'
import portraitSrc from '../assets/portrait/IMG_0121.jpg'

// ---------------------------------------------------------------------------
// Copy — edit these strings freely without touching the JSX below.
// ---------------------------------------------------------------------------

const EYEBROW = 'Her Story'
const TITLE = 'Remembering Jen'

// Paragraph 1 — Where she came from.
const P1_WHERE_SHE_CAME_FROM =
  'Washington is where she was born, but Indiana is where Jen’s heart and home always lived. She came into the world on March 7, 1971, in Kent, Washington — daughter of Hal Grandville O’Neal and Jeannine Kay Clark. Her father passed away when she was young, but David became the dad she carried with her always. And her mother was her north — the person she loved more than anyone in this world. The people who knew her closest knew her as Jenny.'

// Paragraph 2 — Who she was.
const P2_WHO_SHE_WAS =
  'Jen was the kind of woman who could spark up a conversation with anyone, anywhere. Columbia City raised her, and the friends she made there she’d cherish her whole life.'

// Paragraph 3 — Her heart.
const P3_HER_HEART =
  'She had a huge heart, and she was always finding little, meaningful things to give to the people she loved.'

// Paragraph 4 — Her family.
const P4_HER_FAMILY =
  'She raised two kids — Kayla and Tanner — and any chance she got, she was heading back home to be with her mama and to watch the grandkids growing up.'

// Paragraph 5 — Her courage.
const P5_HER_COURAGE =
  'She lived with Lupus, but it never kept her down. She fought through a long life of health struggles and still showed up for the people she loved — always doing her best, always giving more than her body could spare. She found real connection in the Lupus community, among people who truly understood what she carried.'

// Paragraph 6 — Her legacy.
const P6_HER_LEGACY =
  'She struggled sometimes to know where she belonged, but the truth is her place was everywhere — in every story, every laugh, every person she made feel seen. Jen did everything she could with what she had, and though she’s no longer here with us, she lives now in each of our hearts, in the funny memories and the stories we’ll keep telling.'

// Paragraph 7 — Who she leaves behind.
const P7_SHE_LEAVES_BEHIND =
  'She leaves behind her mama Jeannine; her brother and sisters Aaron (Renee), Nikki (Matt), and Tera; her kids Kayla and Tanner; and the nine grandchildren who were the joy of her life — Lily, Oliver, Jonah, Wynter, Adelyn, Alylah, Grasyn, Averie, and Garett. We know she looks down on us every single day.'

const PULL_QUOTE = '“I’m kind of a big deal”'
const PULL_QUOTE_ATTRIBUTION = '— Mom'

const PORTRAIT_SRC = portraitSrc
const PORTRAIT_ALT = 'Portrait of Jen'

// Asymmetric organic blob — gives the photo a soft, hand-cut shape.
const BLOB_RADIUS = '60% 40% 55% 45% / 50% 60% 40% 50%'

// ---------------------------------------------------------------------------

const PARAGRAPHS = [
  P1_WHERE_SHE_CAME_FROM,
  P2_WHO_SHE_WAS,
  P3_HER_HEART,
  P4_HER_FAMILY,
  P5_HER_COURAGE,
  P6_HER_LEGACY,
  P7_SHE_LEAVES_BEHIND,
]

export default function About() {
  return (
    <section id="about" className="bg-gradient-to-b from-lilac to-mist py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow={EYEBROW} title={TITLE} tone="aubergine" />

        <div className="mt-16 md:mt-20">
          <div className="space-y-5 font-sans text-base leading-relaxed text-aubergine sm:text-lg">
            <figure className="mx-auto mb-8 w-full max-w-sm md:float-left md:mb-4 md:mr-10 md:w-[44%] md:max-w-none lg:mr-14 lg:w-[42%]">
              <img
                src={PORTRAIT_SRC}
                alt={PORTRAIT_ALT}
                loading="eager"
                className="aspect-[1290/1346] w-full object-cover object-center shadow-2xl shadow-lavender/50"
                style={{
                  borderRadius: BLOB_RADIUS,
                  shapeOutside: `inset(0 round ${BLOB_RADIUS})`,
                  shapeMargin: '1rem',
                }}
              />
            </figure>
            {PARAGRAPHS.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div aria-hidden="true" className="clear-both" />
        </div>

        <figure className="mx-auto mt-20 max-w-3xl text-center md:mt-24">
          <Butterfly className="mx-auto w-10 text-iris/60" />
          <blockquote className="mt-6 font-display text-2xl italic leading-snug text-aubergine sm:text-3xl md:text-4xl">
            {PULL_QUOTE}
          </blockquote>
          <figcaption className="mt-4 font-display text-base not-italic tracking-wide text-aubergine/85 sm:text-lg">
            {PULL_QUOTE_ATTRIBUTION}
          </figcaption>
          <div
            className="mx-auto mt-8 h-px w-24 bg-gold/60"
            aria-hidden="true"
          />
        </figure>
      </Container>
    </section>
  )
}

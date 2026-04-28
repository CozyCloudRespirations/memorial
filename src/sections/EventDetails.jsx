import { useState } from 'react'
import { motion } from 'framer-motion'
import Container from '../components/Container'
import Butterfly from '../components/Butterfly'

// ============================================================================
// Copy
// ============================================================================

const CARD = {
  eyebrow: "You’re Invited",
  title: "A Celebration of Jen’s Life",
  subtitle: 'Hosted with love by Kayla & Tanner',

  dateLabel: 'Date & Time',
  date: 'Saturday, June 6, 2026',
  time: 'Open house begins at 2:00 PM — come whenever, stay as long as you like',

  locationLabel: 'Location',
  addressLine1: '4280 S Lakeshore Drive',
  addressLine2: 'Mentone, Indiana 46539',

  expectLabel: 'What to Expect',
  expect:
    'Food and drink will be provided. The private pier will be open if you’d like to sit by the water. We’ll have activities to remember Jen and share stories — bring your favorite memory of her.',

  wearLabel: 'Wear',
  wear:
    'Something purple, in her honor. Comfortable shoes recommended — there’s a pier and a yard.',

  gardenLabel: 'For Your Garden',
  garden:
    'A packet of hydrangea seeds for you to take home — they were her favorite. Plant them somewhere you’ll see them, near a window if you can; the scent will travel. The blooms shift color with the pH of your soil, so every garden will grow its own version of her. And before you go, decorate a stone — we’ll line them along the water’s edge to commemorate one of her favorite places to be, right next to the water.',
}

const MAP_QUERY = '4280 S Lakeshore Drive Mentone IN 46539'
const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed&z=15`
const MAP_TITLE = 'Map of 4280 S Lakeshore Drive, Mentone, Indiana'

const FORM_HEADING = 'Will You Be There?'
const SUBMIT_LABEL = 'Send Your Reply'
const SENDING_LABEL = 'Sending…'
const THANK_YOU = 'Thank you. We’ll see you at the lake.'

const ERRORS = {
  name: 'We’d love to know who’s coming.',
  emailRequired: 'An email helps us keep you posted.',
  emailInvalid: 'That doesn’t look quite like an email.',
  rsvp: 'Let us know if you can make it.',
  submit: 'Something didn’t go through. Mind trying again?',
}

// ============================================================================

export default function EventDetails() {
  return (
    <section id="event-details" className="bg-gradient-to-b from-lilac to-mist py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <InvitationCard />
        </motion.div>
      </Container>
    </section>
  )
}

export function Rsvp() {
  return (
    <section id="rsvp" className="bg-gradient-to-b from-lilac to-mist py-24 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <RsvpForm />
        </motion.div>
      </Container>
    </section>
  )
}

// ============================================================================
// Invitation Card
// ============================================================================

function InvitationCard() {
  return (
    <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl bg-ivory px-6 py-10 shadow-2xl shadow-aubergine/15 ring-1 ring-aubergine/5 sm:rounded-3xl sm:px-10 sm:py-14 md:px-16 md:py-16">
      {/* Thin gold inner border — printed-invitation flourish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-xl border border-gold/40 sm:inset-4 sm:rounded-2xl"
      />

      <div className="relative text-center">
        <Butterfly className="mx-auto w-10 text-iris/65" />

        <p className="mt-6 font-sans text-xs uppercase tracking-[0.32em] text-aubergine/85 sm:text-sm">
          {CARD.eyebrow}
        </p>

        <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-tight tracking-wide text-aubergine sm:text-4xl md:text-5xl">
          {CARD.title}
        </h2>

        <p className="mt-3 font-display text-lg italic text-aubergine/80 sm:text-xl">
          {CARD.subtitle}
        </p>

        <div
          className="mx-auto mt-8 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span className="block h-px w-12 bg-gold/60" />
          <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="block h-px w-12 bg-gold/60" />
        </div>
      </div>

      <div className="relative mt-10 space-y-10 text-center sm:mt-12 sm:space-y-12">
        <Block label={CARD.dateLabel}>
          <p className="font-display text-2xl font-normal text-aubergine sm:text-3xl">
            {CARD.date}
          </p>
          <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-aubergine/85 sm:text-base">
            {CARD.time}
          </p>
        </Block>

        <Block label={CARD.locationLabel}>
          <p className="font-display text-2xl font-normal text-aubergine sm:text-3xl">
            {CARD.addressLine1}
          </p>
          <p className="font-display text-2xl font-normal text-aubergine sm:text-3xl">
            {CARD.addressLine2}
          </p>
        </Block>

        <div className="overflow-hidden rounded-2xl shadow-md shadow-aubergine/15 ring-1 ring-aubergine/10">
          <div className="aspect-[16/10] w-full">
            <iframe
              src={MAP_SRC}
              title={MAP_TITLE}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </div>

        <Block label={CARD.expectLabel}>
          <p className="mx-auto max-w-xl font-sans text-base leading-relaxed text-aubergine/85 sm:text-lg">
            {CARD.expect}
          </p>
        </Block>

        <Block label={CARD.wearLabel}>
          <p className="mx-auto max-w-xl font-sans text-base leading-relaxed text-aubergine/85 sm:text-lg">
            {CARD.wear}
          </p>
        </Block>

        <Block label={CARD.gardenLabel}>
          <p className="mx-auto max-w-xl font-sans text-base leading-relaxed text-aubergine/85 sm:text-lg">
            {CARD.garden}
          </p>
        </Block>
      </div>
    </div>
  )
}

function Block({ label, children }) {
  return (
    <div>
      <p className="font-sans text-xs uppercase tracking-[0.28em] text-aubergine/85 sm:text-sm">
        {label}
      </p>
      <div className="mt-3 sm:mt-4">{children}</div>
    </div>
  )
}

// ============================================================================
// RSVP Form
// ============================================================================

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialData = {
  name: '',
  email: '',
  party_size: '1',
  rsvp_status: '',
  memory: '',
}

function RsvpForm() {
  const [data, setData] = useState(initialData)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const update = (field) => (e) => {
    const value = e.target.value
    setData((d) => ({ ...d, [field]: value }))
    if (errors[field]) {
      setErrors((er) => ({ ...er, [field]: undefined }))
    }
  }

  const validate = (d) => {
    const e = {}
    if (!d.name.trim()) e.name = ERRORS.name
    if (!d.email.trim()) e.email = ERRORS.emailRequired
    else if (!EMAIL_RE.test(d.email.trim())) e.email = ERRORS.emailInvalid
    if (!d.rsvp_status) e.rsvp_status = ERRORS.rsvp
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    const fieldErrors = validate(data)
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors)
      return
    }
    setSubmitting(true)
    try {
      const body = new URLSearchParams({
        'form-name': 'rsvp',
        ...data,
      }).toString()
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      if (!res.ok) throw new Error(`Submission failed (${res.status})`)
      setSubmitted(true)
    } catch (err) {
      setSubmitError(ERRORS.submit)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl text-center">
        <Butterfly className="mx-auto w-12 text-iris/70" />
        <p className="mt-6 font-display text-2xl italic leading-snug text-aubergine sm:text-3xl md:text-4xl">
          {THANK_YOU}
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl">
      <h3 className="text-center font-display text-3xl font-normal text-aubergine sm:text-4xl">
        {FORM_HEADING}
      </h3>

      <form
        name="rsvp"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        noValidate
        className="mt-10 space-y-6"
      >
        {/* Hidden inputs Netlify needs to associate the POST with the form */}
        <input type="hidden" name="form-name" value="rsvp" />
        <p className="hidden">
          <label>
            Don’t fill this out: <input name="bot-field" />
          </label>
        </p>

        <Field
          id="rsvp-name"
          label="Your Name"
          required
          error={errors.name}
        >
          <input
            id="rsvp-name"
            name="name"
            type="text"
            value={data.name}
            onChange={update('name')}
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'rsvp-name-error' : undefined}
            className={inputClass(!!errors.name)}
          />
        </Field>

        <Field
          id="rsvp-email"
          label="Email"
          required
          error={errors.email}
        >
          <input
            id="rsvp-email"
            name="email"
            type="email"
            value={data.email}
            onChange={update('email')}
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'rsvp-email-error' : undefined}
            className={inputClass(!!errors.email)}
          />
        </Field>

        <Field id="rsvp-party" label="How many of you?">
          <select
            id="rsvp-party"
            name="party_size"
            value={data.party_size}
            onChange={update('party_size')}
            className={inputClass(false)}
          >
            <option value="1">Just me</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5+">5 or more</option>
          </select>
        </Field>

        <fieldset>
          <legend className="font-sans text-sm font-medium text-aubergine">
            Will you be there?
            <span className="text-iris" aria-hidden="true">
              {' '}*
            </span>
            <span className="sr-only"> required</span>
          </legend>
          <div className="mt-3 space-y-2">
            <RadioOption
              name="rsvp_status"
              value="yes"
              current={data.rsvp_status}
              onChange={update('rsvp_status')}
            >
              Yes, can’t wait
            </RadioOption>
            <RadioOption
              name="rsvp_status"
              value="no"
              current={data.rsvp_status}
              onChange={update('rsvp_status')}
            >
              Wish I could, but no
            </RadioOption>
            <RadioOption
              name="rsvp_status"
              value="maybe"
              current={data.rsvp_status}
              onChange={update('rsvp_status')}
            >
              Not sure yet
            </RadioOption>
          </div>
          {errors.rsvp_status && (
            <p className="mt-2 font-sans text-sm italic text-aubergine/80">
              {errors.rsvp_status}
            </p>
          )}
        </fieldset>

        <Field
          id="rsvp-memory"
          label="A favorite memory of Jen, if you’d like to share one"
        >
          <textarea
            id="rsvp-memory"
            name="memory"
            rows={4}
            value={data.memory}
            onChange={update('memory')}
            className={inputClass(false)}
          />
        </Field>

        {submitError && (
          <p
            role="alert"
            className="rounded-xl bg-iris/10 p-4 text-center font-sans text-sm italic text-aubergine/85"
          >
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal px-8 py-3.5 font-sans text-sm font-medium tracking-wide text-ivory transition-all duration-300 hover:bg-royal/90 hover:shadow-lg hover:shadow-royal/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 focus-visible:ring-offset-mist disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
        >
          {submitting ? SENDING_LABEL : SUBMIT_LABEL}
        </button>
      </form>
    </div>
  )
}

function inputClass(error) {
  return `block w-full rounded-xl border bg-ivory px-4 py-3 font-sans text-base text-aubergine transition-colors placeholder:text-aubergine/40 focus:outline-none focus:ring-2 focus:ring-royal/30 ${
    error ? 'border-iris focus:border-royal' : 'border-lavender focus:border-royal'
  }`
}

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-sans text-sm font-medium text-aubergine"
      >
        {label}
        {required && (
          <>
            <span className="text-iris" aria-hidden="true">
              {' '}*
            </span>
            <span className="sr-only"> required</span>
          </>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 font-sans text-sm italic text-aubergine/80"
        >
          {error}
        </p>
      )}
    </div>
  )
}

function RadioOption({ name, value, current, onChange, children }) {
  const checked = current === value
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-xl border bg-ivory px-4 py-3 transition-colors focus-within:ring-2 focus-within:ring-royal/30 ${
        checked
          ? 'border-royal ring-1 ring-royal/30'
          : 'border-lavender hover:border-iris'
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-royal"
      />
      <span className="font-sans text-base text-aubergine">{children}</span>
    </label>
  )
}

export default function SectionHeading({
  eyebrow,
  title,
  tone = 'aubergine',
  align = 'center',
}) {
  const titleColor = tone === 'royal' ? 'text-royal' : 'text-aubergine'
  const alignment = align === 'left' ? 'text-left' : 'text-center'
  const decorJustify = align === 'left' ? 'justify-start' : 'justify-center'

  return (
    <div className={alignment}>
      {eyebrow && (
        <p className="font-sans text-xs uppercase tracking-[0.32em] text-aubergine/85">
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-4 font-display text-4xl font-normal tracking-wide sm:text-5xl md:text-6xl ${titleColor}`}
      >
        {title}
      </h2>
      <div
        className={`mt-6 flex items-center gap-3 ${decorJustify}`}
        aria-hidden="true"
      >
        <span className="block h-px w-16 bg-gold/70" />
        <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
        <span className="block h-px w-16 bg-gold/70" />
      </div>
    </div>
  )
}

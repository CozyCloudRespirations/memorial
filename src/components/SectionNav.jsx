import { useEffect, useState } from 'react'
import Butterfly from './Butterfly'

const SECTIONS = [
  { id: 'hero',          label: 'Top' },
  { id: 'about',         label: 'Remembering' },
  { id: 'gallery',       label: 'Moments' },
  { id: 'family',        label: 'Family' },
  { id: 'event-details', label: 'Details' },
  { id: 'lanterns',      label: 'Lanterns' },
  { id: 'rsvp',          label: 'RSVP' },
]

export default function SectionNav() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label="Page sections"
      className="fixed inset-x-0 top-0 z-50 border-b border-aubergine/15 bg-ivory shadow-md shadow-aubergine/10"
    >
      <ul className="mx-auto flex max-w-5xl items-center justify-center gap-1.5 px-2 py-2 sm:gap-1 sm:px-4 sm:py-3 md:gap-2">
        {SECTIONS.map((s) => {
          const isActive = active === s.id
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-label={`Jump to ${s.label}`}
                aria-current={isActive ? 'true' : undefined}
                className={`group relative flex items-center gap-1.5 rounded-full px-2.5 py-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 sm:gap-2 sm:px-3.5 ${
                  isActive
                    ? 'bg-aubergine text-ivory shadow-sm shadow-aubergine/20'
                    : 'bg-lilac text-aubergine hover:bg-lavender hover:text-aubergine sm:bg-transparent sm:hover:bg-lavender/50'
                }`}
              >
                <Butterfly className="w-6 shrink-0 stroke-[1.6] sm:w-5 sm:stroke-[1.2]" />
                <span className="hidden font-display text-sm italic sm:inline sm:text-base">
                  {s.label}
                </span>
                <span
                  className="pointer-events-none absolute left-1/2 top-full mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-aubergine px-2.5 py-1 font-display text-xs italic text-ivory opacity-0 shadow-lg shadow-aubergine/30 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 max-sm:group-hover:block max-sm:group-hover:opacity-100 sm:hidden"
                >
                  {s.label}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

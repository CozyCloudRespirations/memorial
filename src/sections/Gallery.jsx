import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'

// ---------------------------------------------------------------------------
// Copy
// ---------------------------------------------------------------------------

const EYEBROW = 'Through the Years'
const TITLE = 'Moments'
const INTRO = 'Some of the moments that made her her.'

// ---------------------------------------------------------------------------
// Images
//
// All photos in src/assets/gallery/ are imported via Vite's import.meta.glob
// and ordered explicitly below. The order interleaves older photos with
// newer ones so the masonry has rhythm rather than chronological clusters.
//
// To customize:
//   - Reorder: rearrange GALLERY entries
//   - Drop a photo: comment out or remove its row
//   - Add a new photo: drop the file in src/assets/gallery/ and add a row
//   - Customize alt text per photo: edit the alt field on each row
// ---------------------------------------------------------------------------

const galleryModules = import.meta.glob(
  '../assets/gallery/*.{jpg,jpeg,png,JPG,JPEG,PNG}',
  { eager: true, import: 'default' },
)

const GALLERY = [
  { file: '1688911665121625544.JPG', alt: 'A photo of Jen' },
  { file: 'IMG_0121.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_7220.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0094.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0122.jpg',            alt: 'A photo of Jen' },
  { file: '2666232242325803272.JPG', alt: 'A photo of Jen' },
  { file: 'IMG_0102.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0123.jpg',            alt: 'A photo of Jen' },
  { file: '8795936833504920353.JPG', alt: 'A photo of Jen' },
  { file: 'IMG_7044.PNG',            alt: 'A photo of Jen' },
  { file: 'IMG_0124.jpg',            alt: 'A photo of Jen' },
  { file: '2089733144914722261.JPG', alt: 'A photo of Jen' },
  { file: 'IMG_7225.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0125.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_0098.jpeg',           alt: 'A photo of Jen' },
  { file: '3938683423053545799.JPG', alt: 'A photo of Jen' },
  { file: 'IMG_0126.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_7259.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0096.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0127.jpg',            alt: 'A photo of Jen' },
  { file: '787671341446199706.JPG',  alt: 'A photo of Jen' },
  { file: 'IMG_0114.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0128.jpg',            alt: 'A photo of Jen' },
  { file: '2642929721394944481.JPG', alt: 'A photo of Jen' },
  { file: 'IMG_7045.PNG',            alt: 'A photo of Jen' },
  { file: 'IMG_0129.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_0103.jpeg',           alt: 'A photo of Jen' },
  { file: '8854232039529397977.JPG', alt: 'A photo of Jen' },
  { file: 'IMG_0130.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_7046.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0099.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0131.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_7035.PNG',            alt: 'A photo of Jen' },
  { file: 'IMG_0112.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0132.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_6974.JPG',            alt: 'A photo of Jen' },
  { file: 'IMG_0105.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0133.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_7047.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0095.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0135.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_0101.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0097.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0136.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_0104.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0100.jpeg',           alt: 'A photo of Jen' },
  { file: 'IMG_0137.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_0138.jpg',            alt: 'A photo of Jen' },
  { file: 'IMG_0139.jpg',            alt: 'A photo of Jen' },
]

const images = GALLERY.map(({ file, alt }) => ({
  src: galleryModules[`../assets/gallery/${file}`],
  alt,
})).filter((img) => img.src)

// ---------------------------------------------------------------------------

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)
  const triggerRefs = useRef([])
  const wasOpen = useRef(false)
  const lastOpenIndex = useRef(null)

  // Return focus to the originating thumbnail after the lightbox closes
  useEffect(() => {
    if (activeIndex === null && wasOpen.current) {
      triggerRefs.current[lastOpenIndex.current]?.focus()
      wasOpen.current = false
    }
    if (activeIndex !== null) {
      wasOpen.current = true
      lastOpenIndex.current = activeIndex
    }
  }, [activeIndex])

  const open = (i) => setActiveIndex(i)
  const close = () => setActiveIndex(null)
  const next = () => setActiveIndex((i) => (i + 1) % images.length)
  const prev = () =>
    setActiveIndex((i) => (i - 1 + images.length) % images.length)

  return (
    <section id="gallery" className="bg-gradient-to-b from-mist to-lilac py-24 md:py-32">
      <Container>
        <SectionHeading eyebrow={EYEBROW} title={TITLE} tone="aubergine" />

        <p className="mx-auto mt-8 max-w-xl text-center font-sans text-base italic text-aubergine/85 sm:text-lg">
          {INTRO}
        </p>

        <div className="mt-14 columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3 lg:gap-6">
          {images.map((img, i) => (
            <motion.button
              key={img.src}
              ref={(el) => {
                triggerRefs.current[i] = el
              }}
              type="button"
              onClick={() => open(i)}
              aria-label={`Open ${img.alt}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.6,
                delay: (i % 4) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-mist shadow-sm shadow-lavender/30 ring-1 ring-aubergine/5 transition-shadow duration-300 hover:shadow-lg hover:shadow-lavender/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2 focus-visible:ring-offset-ivory sm:mb-5 lg:mb-6"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-lavender/0 transition-colors duration-300 group-hover:bg-lavender/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-aubergine/70 text-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
              >
                <Maximize2 className="h-4 w-4" strokeWidth={1.6} />
              </span>
            </motion.button>
          ))}
        </div>
      </Container>

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        onClose={close}
        onNext={next}
        onPrev={prev}
      />
    </section>
  )
}

// ---------------------------------------------------------------------------
// Lightbox — built from scratch, portaled to document.body
// ---------------------------------------------------------------------------

function Lightbox({ images, activeIndex, onClose, onNext, onPrev }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (activeIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = setTimeout(() => closeRef.current?.focus(), 0)

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onPrev()
        return
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        onNext()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('button')
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKey)

    return () => {
      clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [activeIndex, onClose, onNext, onPrev])

  if (activeIndex === null) return null

  const img = images[activeIndex]

  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={onBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-aubergine/95 p-4 sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/10 text-ivory backdrop-blur-sm transition-colors duration-200 hover:bg-ivory/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" strokeWidth={1.8} />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onPrev()
        }}
        aria-label="Previous image"
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory backdrop-blur-sm transition-colors duration-200 hover:bg-ivory/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory sm:left-6"
      >
        <ChevronLeft className="h-6 w-6" strokeWidth={1.5} />
      </button>

      <img
        key={img.src}
        src={img.src}
        alt={img.alt}
        className="max-h-[85vh] max-w-[88vw] rounded-2xl object-contain shadow-2xl shadow-black/40"
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onNext()
        }}
        aria-label="Next image"
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/10 text-ivory backdrop-blur-sm transition-colors duration-200 hover:bg-ivory/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory sm:right-6"
      >
        <ChevronRight className="h-6 w-6" strokeWidth={1.5} />
      </button>
    </div>,
    document.body,
  )
}

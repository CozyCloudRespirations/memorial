import { useId } from 'react'
import './Hydrangea.css'

// ============================================================================
// Hydrangea — translucent, glass-like cluster of ~30 four-petal florets in
// three z-layers (back → mid → front). Two gradient variants (cool/warm
// purple) randomly assigned per floret to mimic the natural color variation
// of a real hydrangea bloom. Each instance uses useId for unique gradient
// IDs so multiple blooms on the page don't collide on `url(#...)` refs.
// ============================================================================

// Petal silhouette: smooth teardrop, wider in the middle, narrowing to base
// (origin) and rounded at the outer tip. Pointing up (rotated to 0/90/180/270
// for the 4-petal arrangement).
const PETAL_PATH =
  'M 0 0 C -10 -3, -10.5 -16, 0 -22 C 10.5 -16, 10 -3, 0 0 Z'

// Floret positions, ordered back → mid → front so DOM order = paint order.
const FLORETS = [
  // Back layer (smallest, behind)
  { x: 50,  y: 55,  scale: 0.55, rotate: 22, variant: 'cool' },
  { x: 75,  y: 45,  scale: 0.6,  rotate: 0,  variant: 'warm' },
  { x: 100, y: 38,  scale: 0.65, rotate: 45, variant: 'cool' },
  { x: 125, y: 45,  scale: 0.6,  rotate: 18, variant: 'warm' },
  { x: 150, y: 55,  scale: 0.55, rotate: 35, variant: 'cool' },
  { x: 42,  y: 90,  scale: 0.6,  rotate: 60, variant: 'cool' },
  { x: 158, y: 90,  scale: 0.6,  rotate: 12, variant: 'warm' },
  { x: 40,  y: 115, scale: 0.55, rotate: 28, variant: 'warm' },
  { x: 160, y: 115, scale: 0.55, rotate: 42, variant: 'cool' },

  // Mid layer
  { x: 65,  y: 70,  scale: 0.75, rotate: 8,  variant: 'warm' },
  { x: 90,  y: 60,  scale: 0.8,  rotate: 30, variant: 'cool' },
  { x: 115, y: 60,  scale: 0.8,  rotate: 50, variant: 'warm' },
  { x: 140, y: 70,  scale: 0.75, rotate: 22, variant: 'cool' },
  { x: 60,  y: 100, scale: 0.8,  rotate: 0,  variant: 'cool' },
  { x: 145, y: 100, scale: 0.8,  rotate: 38, variant: 'warm' },
  { x: 70,  y: 125, scale: 0.78, rotate: 42, variant: 'warm' },
  { x: 130, y: 125, scale: 0.78, rotate: 18, variant: 'cool' },
  { x: 90,  y: 150, scale: 0.75, rotate: 15, variant: 'cool' },
  { x: 115, y: 150, scale: 0.75, rotate: 60, variant: 'warm' },
  { x: 55,  y: 145, scale: 0.65, rotate: 48, variant: 'warm' },
  { x: 150, y: 148, scale: 0.65, rotate: 8,  variant: 'cool' },
  { x: 100, y: 168, scale: 0.7,  rotate: 30, variant: 'cool' },

  // Front layer (largest, on top)
  { x: 92,  y: 80,  scale: 0.95, rotate: 12, variant: 'warm' },
  { x: 115, y: 80,  scale: 0.95, rotate: 35, variant: 'cool' },
  { x: 75,  y: 100, scale: 1.0,  rotate: 0,  variant: 'cool' },
  { x: 102, y: 95,  scale: 1.05, rotate: 28, variant: 'warm' },
  { x: 130, y: 100, scale: 1.0,  rotate: 50, variant: 'warm' },
  { x: 85,  y: 128, scale: 0.95, rotate: 40, variant: 'cool' },
  { x: 115, y: 128, scale: 1.0,  rotate: 18, variant: 'warm' },
  { x: 102, y: 148, scale: 0.95, rotate: 62, variant: 'cool' },
]

function Floret({ x, y, scale, rotate, variant, ids }) {
  const fill = variant === 'warm' ? `url(#${ids.warm})` : `url(#${ids.cool})`
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate})`}>
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path
            d={PETAL_PATH}
            fill={fill}
            stroke="#ffffff"
            strokeOpacity="0.35"
            strokeWidth="0.4"
            strokeLinejoin="round"
          />
        </g>
      ))}
      <circle cx="0" cy="0" r="2.5" fill={`url(#${ids.center})`} />
    </g>
  )
}

export default function Hydrangea({ className = '', style }) {
  const raw = useId().replace(/:/g, '')
  const ids = {
    cool: `${raw}-c`,
    warm: `${raw}-w`,
    center: `${raw}-mid`,
  }

  return (
    <div className={`hydrangea ${className}`} style={style} aria-hidden="true">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Cool variant — blue-leaning purple. Off-center origin (upper-left)
              creates the impression of light catching the petal like glass. */}
          <radialGradient id={ids.cool} cx="0.36" cy="0.3" r="0.72">
            <stop offset="0" stopColor="#f0e6f8" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#b09ad5" stopOpacity="0.92" />
            <stop offset="0.75" stopColor="#6e57a8" stopOpacity="0.85" />
            <stop offset="1" stopColor="#3d2870" stopOpacity="0.78" />
          </radialGradient>
          {/* Warm variant — pink-leaning purple, for natural color variation. */}
          <radialGradient id={ids.warm} cx="0.36" cy="0.3" r="0.72">
            <stop offset="0" stopColor="#f8e8f5" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#d4b0d8" stopOpacity="0.9" />
            <stop offset="0.75" stopColor="#a06cb0" stopOpacity="0.85" />
            <stop offset="1" stopColor="#5a3870" stopOpacity="0.78" />
          </radialGradient>
          {/* Floret center: small light pinprick fading to deep purple. */}
          <radialGradient id={ids.center} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="0.55" stopColor="#a895c2" stopOpacity="0.5" />
            <stop offset="1" stopColor="#3d2870" stopOpacity="0.85" />
          </radialGradient>
        </defs>

        {FLORETS.map((f, i) => (
          <Floret key={i} {...f} ids={ids} />
        ))}
      </svg>
    </div>
  )
}

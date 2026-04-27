import { useId } from 'react'
import './Butterflies.css'

// ============================================================================
// Drifting butterflies layer
//
// A fixed pointer-events-none layer that sits behind page text (z-0) and above
// section backgrounds (which are static, so render below positioned z=0).
// Container.jsx is at relative z-10 — text is always on top.
//
// Each butterfly is wrapped in an .absolute .bf div whose CSS animation
// translates it across the viewport with sine-ish vertical drift. Inside the
// SVG, the .bf-wings group oscillates scaleX with transform-origin pinned to
// the body axis, producing the wing flutter. Body & antennae render on top
// of the wings and don't scale.
// ============================================================================

export default function Butterflies() {
  return (
    <div
      className="bf-layer pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="bf bf-1" style={{ opacity: 0.65 }}>
        <RedSpottedPurple size={56} />
      </div>
      <div className="bf bf-2" style={{ opacity: 0.55 }}>
        <PipevineSwallowtail size={42} />
      </div>
      <div className="bf bf-3" style={{ opacity: 0.7 }}>
        <SpicebushSwallowtail size={64} />
      </div>
      <div className="bf bf-4" style={{ opacity: 0.6 }}>
        <PipevineSwallowtail size={38} />
      </div>
    </div>
  )
}

// ============================================================================
// Shared geometry
// ============================================================================

// Wing paths shared by all species — anatomy is the same; only fills/spots/
// tails differ per species. Slight asymmetry between left and right paths
// reads as "alive" rather than mirrored.

const PATH_LEFT_FORE =
  'M 100 50 C 92 32, 70 18, 42 24 C 28 32, 22 50, 32 64 C 50 70, 78 68, 100 64 Z'
const PATH_RIGHT_FORE =
  'M 100 50 C 108 33, 130 18, 158 24 C 172 31, 178 50, 168 64 C 150 71, 122 68, 100 64 Z'
const PATH_LEFT_HIND =
  'M 100 64 C 78 64, 52 72, 38 84 C 28 100, 30 116, 46 122 C 64 124, 84 116, 96 100 C 100 88, 100 76, 100 64 Z'
const PATH_RIGHT_HIND =
  'M 100 64 C 122 64, 148 72, 162 84 C 172 100, 170 116, 154 122 C 136 124, 116 116, 104 100 C 100 88, 100 76, 100 64 Z'

// Vein paths — fan from body outward across the wing.
const LEFT_FORE_VEINS = [
  'M 100 55 C 80 42, 60 32, 45 27',
  'M 100 58 C 78 48, 58 44, 36 50',
  'M 100 62 C 78 56, 56 56, 33 62',
]
const RIGHT_FORE_VEINS = [
  'M 100 55 C 120 42, 140 32, 156 28',
  'M 100 58 C 122 48, 142 44, 164 50',
  'M 100 62 C 122 56, 144 56, 167 62',
]
const LEFT_HIND_VEINS = [
  'M 100 70 C 80 78, 60 88, 42 100',
  'M 100 76 C 80 92, 64 110, 50 118',
  'M 100 84 C 84 108, 78 116, 70 120',
]
const RIGHT_HIND_VEINS = [
  'M 100 70 C 120 78, 140 88, 158 100',
  'M 100 76 C 120 92, 136 110, 150 118',
  'M 100 84 C 116 108, 122 116, 130 120',
]

// Swallowtail tails — small triangular extensions hanging from the hindwing.
const LEFT_TAIL = 'M 50 112 L 48 134 L 58 120 Z'
const RIGHT_TAIL = 'M 150 112 L 152 134 L 142 120 Z'

// ============================================================================
// Reusable body
// ============================================================================

function ButterflyBody({ color }) {
  return (
    <g>
      {/* Thorax */}
      <ellipse cx="100" cy="60" rx="3.5" ry="7" fill={color} />
      {/* Abdomen segments — slightly narrowing toward the tail */}
      <ellipse cx="100" cy="74" rx="2.8" ry="6" fill={color} />
      <ellipse cx="100" cy="86" rx="2.3" ry="5" fill={color} opacity="0.92" />
      <ellipse cx="100" cy="96" rx="1.9" ry="4" fill={color} opacity="0.88" />
      <ellipse cx="100" cy="104" rx="1.4" ry="3" fill={color} opacity="0.85" />
      {/* Head */}
      <circle cx="100" cy="50" r="3" fill={color} />
      {/* Eye highlight */}
      <circle cx="98.6" cy="48.8" r="0.7" fill="#3a2660" opacity="0.6" />
      {/* Antennae — curve up and outward, ending in clubbed tips */}
      <path
        d="M 97.5 47 C 91 38, 86 30, 82 24"
        stroke={color}
        strokeWidth="0.7"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 102.5 47 C 109 38, 114 30, 118 24"
        stroke={color}
        strokeWidth="0.7"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="82" cy="24" r="1.3" fill={color} />
      <circle cx="118" cy="24" r="1.3" fill={color} />
    </g>
  )
}

function useIds(keys) {
  const raw = useId().replace(/:/g, '')
  return Object.fromEntries(keys.map((k) => [k, `${raw}-${k}`]))
}

// ============================================================================
// Red-spotted Purple — Limenitis arthemis astyanax
// Black wings, blue-purple iridescent wash, small orange edge spots, no tails.
// ============================================================================

function RedSpottedPurple({ size }) {
  const id = useIds(['fore', 'hind'])
  const veinColor = '#0a0418'
  const spotColor = '#d68745'

  return (
    <svg
      width={size}
      height={size * (160 / 200)}
      viewBox="0 0 200 160"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={id.fore} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0" stopColor="#5e3a96" />
          <stop offset="0.45" stopColor="#3a1f70" />
          <stop offset="0.85" stopColor="#170828" />
          <stop offset="1" stopColor="#0a0418" />
        </radialGradient>
        <radialGradient id={id.hind} cx="0.5" cy="0.45" r="0.8">
          <stop offset="0" stopColor="#7245b4" />
          <stop offset="0.4" stopColor="#4a2a8a" />
          <stop offset="0.8" stopColor="#1d0f3a" />
          <stop offset="1" stopColor="#0a0418" />
        </radialGradient>
      </defs>

      <g className="bf-wings">
        {/* Left forewing */}
        <path d={PATH_LEFT_FORE} fill={`url(#${id.fore})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.55"
          strokeLinecap="round"
        >
          {LEFT_FORE_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <circle cx="36" cy="55" r="1.5" fill={spotColor} opacity="0.85" />
        <circle cx="40" cy="62" r="1.3" fill={spotColor} opacity="0.85" />

        {/* Left hindwing */}
        <path d={PATH_LEFT_HIND} fill={`url(#${id.hind})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.55"
          strokeLinecap="round"
        >
          {LEFT_HIND_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <circle cx="46" cy="118" r="1.5" fill={spotColor} opacity="0.85" />
        <circle cx="58" cy="120" r="1.5" fill={spotColor} opacity="0.85" />
        <circle cx="74" cy="118" r="1.5" fill={spotColor} opacity="0.85" />

        {/* Right forewing */}
        <path d={PATH_RIGHT_FORE} fill={`url(#${id.fore})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.55"
          strokeLinecap="round"
        >
          {RIGHT_FORE_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <circle cx="164" cy="55" r="1.5" fill={spotColor} opacity="0.85" />
        <circle cx="160" cy="62" r="1.3" fill={spotColor} opacity="0.85" />

        {/* Right hindwing */}
        <path d={PATH_RIGHT_HIND} fill={`url(#${id.hind})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.55"
          strokeLinecap="round"
        >
          {RIGHT_HIND_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <circle cx="154" cy="118" r="1.5" fill={spotColor} opacity="0.85" />
        <circle cx="142" cy="120" r="1.5" fill={spotColor} opacity="0.85" />
        <circle cx="126" cy="118" r="1.5" fill={spotColor} opacity="0.85" />
      </g>

      <ButterflyBody color="#1a0e2a" />
    </svg>
  )
}

// ============================================================================
// Pipevine Swallowtail — Battus philenor
// Dark forewings, hindwings with strong blue-violet iridescent shimmer plus
// a row of pale cream spots along the outer margin. Has tails.
// ============================================================================

function PipevineSwallowtail({ size }) {
  const id = useIds(['fore', 'hind'])
  const veinColor = '#06031a'
  const spotColor = '#f0e3d0'

  return (
    <svg
      width={size}
      height={size * (160 / 200)}
      viewBox="0 0 200 160"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={id.fore} cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stopColor="#221340" />
          <stop offset="0.5" stopColor="#120824" />
          <stop offset="1" stopColor="#05030f" />
        </radialGradient>
        <radialGradient id={id.hind} cx="0.5" cy="0.4" r="0.85">
          <stop offset="0" stopColor="#8a5edc" />
          <stop offset="0.35" stopColor="#5832b0" />
          <stop offset="0.7" stopColor="#22115c" />
          <stop offset="1" stopColor="#05030f" />
        </radialGradient>
      </defs>

      <g className="bf-wings">
        {/* Tails draw first so wings layer over their tops cleanly */}
        <path d={LEFT_TAIL} fill={`url(#${id.hind})`} />
        <path d={RIGHT_TAIL} fill={`url(#${id.hind})`} />

        {/* Left forewing */}
        <path d={PATH_LEFT_FORE} fill={`url(#${id.fore})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.7"
          strokeLinecap="round"
        >
          {LEFT_FORE_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>

        {/* Left hindwing */}
        <path d={PATH_LEFT_HIND} fill={`url(#${id.hind})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.55"
          strokeLinecap="round"
        >
          {LEFT_HIND_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {/* Pale marginal spots — Pipevine's signature row */}
        <circle cx="44" cy="115" r="1.6" fill={spotColor} opacity="0.85" />
        <circle cx="55" cy="120" r="1.6" fill={spotColor} opacity="0.85" />
        <circle cx="68" cy="120" r="1.6" fill={spotColor} opacity="0.85" />
        <circle cx="80" cy="116" r="1.5" fill={spotColor} opacity="0.85" />
        <circle cx="90" cy="108" r="1.4" fill={spotColor} opacity="0.85" />

        {/* Right forewing */}
        <path d={PATH_RIGHT_FORE} fill={`url(#${id.fore})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.7"
          strokeLinecap="round"
        >
          {RIGHT_FORE_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>

        {/* Right hindwing */}
        <path d={PATH_RIGHT_HIND} fill={`url(#${id.hind})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.55"
          strokeLinecap="round"
        >
          {RIGHT_HIND_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <circle cx="156" cy="115" r="1.6" fill={spotColor} opacity="0.85" />
        <circle cx="145" cy="120" r="1.6" fill={spotColor} opacity="0.85" />
        <circle cx="132" cy="120" r="1.6" fill={spotColor} opacity="0.85" />
        <circle cx="120" cy="116" r="1.5" fill={spotColor} opacity="0.85" />
        <circle cx="110" cy="108" r="1.4" fill={spotColor} opacity="0.85" />
      </g>

      <ButterflyBody color="#15102a" />
    </svg>
  )
}

// ============================================================================
// Spicebush Swallowtail — Papilio troilus
// Dark wings with a soft blue-purple cloud on the hindwings and pale cream
// marginal spots on both fore- and hindwings. Has tails.
// ============================================================================

function SpicebushSwallowtail({ size }) {
  const id = useIds(['fore', 'hind'])
  const veinColor = '#0a0820'
  const spotColor = '#ede0c5'

  return (
    <svg
      width={size}
      height={size * (160 / 200)}
      viewBox="0 0 200 160"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={id.fore} cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stopColor="#2d1f4a" />
          <stop offset="0.55" stopColor="#180e30" />
          <stop offset="1" stopColor="#080418" />
        </radialGradient>
        <radialGradient id={id.hind} cx="0.5" cy="0.45" r="0.78">
          <stop offset="0" stopColor="#5d7eb8" />
          <stop offset="0.3" stopColor="#3d4a8a" />
          <stop offset="0.65" stopColor="#1f1844" />
          <stop offset="1" stopColor="#080418" />
        </radialGradient>
      </defs>

      <g className="bf-wings">
        {/* Tails first */}
        <path d={LEFT_TAIL} fill={`url(#${id.hind})`} />
        <path d={RIGHT_TAIL} fill={`url(#${id.hind})`} />

        {/* Left forewing */}
        <path d={PATH_LEFT_FORE} fill={`url(#${id.fore})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.6"
          strokeLinecap="round"
        >
          {LEFT_FORE_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        {/* Forewing marginal spots */}
        <circle cx="35" cy="56" r="1.3" fill={spotColor} opacity="0.85" />
        <circle cx="38" cy="62" r="1.3" fill={spotColor} opacity="0.85" />
        <circle cx="46" cy="66" r="1.2" fill={spotColor} opacity="0.85" />

        {/* Left hindwing */}
        <path d={PATH_LEFT_HIND} fill={`url(#${id.hind})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.5"
          strokeLinecap="round"
        >
          {LEFT_HIND_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <circle cx="44" cy="116" r="1.4" fill={spotColor} opacity="0.85" />
        <circle cx="56" cy="120" r="1.4" fill={spotColor} opacity="0.85" />
        <circle cx="70" cy="120" r="1.4" fill={spotColor} opacity="0.85" />
        <circle cx="82" cy="116" r="1.3" fill={spotColor} opacity="0.85" />

        {/* Right forewing */}
        <path d={PATH_RIGHT_FORE} fill={`url(#${id.fore})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.6"
          strokeLinecap="round"
        >
          {RIGHT_FORE_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <circle cx="165" cy="56" r="1.3" fill={spotColor} opacity="0.85" />
        <circle cx="162" cy="62" r="1.3" fill={spotColor} opacity="0.85" />
        <circle cx="154" cy="66" r="1.2" fill={spotColor} opacity="0.85" />

        {/* Right hindwing */}
        <path d={PATH_RIGHT_HIND} fill={`url(#${id.hind})`} />
        <g
          stroke={veinColor}
          strokeWidth="1"
          fill="none"
          opacity="0.5"
          strokeLinecap="round"
        >
          {RIGHT_HIND_VEINS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <circle cx="156" cy="116" r="1.4" fill={spotColor} opacity="0.85" />
        <circle cx="144" cy="120" r="1.4" fill={spotColor} opacity="0.85" />
        <circle cx="130" cy="120" r="1.4" fill={spotColor} opacity="0.85" />
        <circle cx="118" cy="116" r="1.3" fill={spotColor} opacity="0.85" />
      </g>

      <ButterflyBody color="#1c1530" />
    </svg>
  )
}

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Droplets, Gauge, Layers } from 'lucide-react'
import { ensureGsapPlugins, prefersReducedMotion } from '../utils/animations'
import { cn } from '../utils/cn'

const INSPECTION_MODES = [
  { id: 'flow', label: 'Fluid Circuit', icon: Droplets },
  { id: 'seal', label: 'Push-Fit Seal', icon: Gauge },
  { id: 'bore', label: 'Wall Tolerance', icon: Layers },
]

export function AnimatedPipeSVG() {
  const containerRef = useRef(null)
  const [activeMode, setActiveMode] = useState('flow')

  useEffect(() => {
    if (prefersReducedMotion()) return

    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      gsap.to('.nf-flow-dash', {
        strokeDashoffset: -112,
        duration: 2.6,
        ease: 'none',
        repeat: -1,
      })

      gsap.to('.nf-flow-dash-fast', {
        strokeDashoffset: -112,
        duration: 1.85,
        ease: 'none',
        repeat: -1,
      })

      gsap.to('.nf-pulse-ring', {
        scale: 1.38,
        opacity: 0,
        transformOrigin: '50% 50%',
        duration: 1.9,
        stagger: 0.45,
        ease: 'power2.out',
        repeat: -1,
      })

      gsap.to('.nf-float-badge', {
        y: -5,
        duration: 2.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-3xl border border-novaflow-border bg-white shadow-card-elevated"
    >
      {/* Top engineering schematic header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-novaflow-border bg-novaflow-bg/75 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-2.5 w-2.5 rounded-full bg-novaflow-cyan ring-4 ring-novaflow-cyan/20" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-industrial text-novaflow-navy">
            RO-58 Circuit Schematic
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-1 rounded-xl border border-novaflow-border bg-white p-1"
          role="tablist"
          aria-label="Inspect tubing characteristics"
        >
          {INSPECTION_MODES.map((mode) => {
            const Icon = mode.icon
            const isActive = activeMode === mode.id
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveMode(mode.id)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer',
                  isActive
                    ? 'bg-novaflow-navy text-white shadow-sm'
                    : 'text-novaflow-muted hover:text-novaflow-navy hover:bg-novaflow-bg',
                )}
              >
                <Icon className="h-3 w-3" aria-hidden="true" />
                <span>{mode.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Main CAD / Tubing SVG stage */}
      <div className="relative bg-novaflow-bg/50 bg-blueprint-grid bg-grid-32 p-3 sm:p-5">
        <svg
          viewBox="0 0 640 410"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Animated NovaFlow RO purifier multi-line tubing circuit showing feed, permeate, and reject pipes with push-fit connectors and wall thickness cross section"
        >
          <defs>
            <linearGradient id="nfManifoldGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#082D68" />
              <stop offset="55%" stopColor="#0F4698" />
              <stop offset="100%" stopColor="#1769D2" />
            </linearGradient>
            <linearGradient id="nfCyanGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#52B8FF" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#52B8FF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#1769D2" stopOpacity="0.4" />
            </linearGradient>
            <filter id="nfSoftShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#082D68" floodOpacity="0.14" />
            </filter>
          </defs>

          {/* Subtle blueprint coordinate markers */}
          <g fill="#4C647E" opacity="0.55" fontFamily="JetBrains Mono, monospace" fontSize="9">
            <text x="14" y="20">AXIS-X // 0.00</text>
            <text x="530" y="20">SCALE 1:1.5</text>
            <line x1="14" y1="28" x2="626" y2="28" stroke="#1769D2" strokeOpacity="0.14" strokeDasharray="3 4" />
          </g>

          {/* Left RO Membrane Manifold Housing */}
          <g filter="url(#nfSoftShadow)">
            <rect
              x="28"
              y="74"
              width="148"
              height="252"
              rx="22"
              fill="url(#nfManifoldGrad)"
            />
            <rect
              x="40"
              y="88"
              width="124"
              height="224"
              rx="15"
              fill="none"
              stroke="#52B8FF"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            {/* Housing specular highlight */}
            <rect
              x="38"
              y="86"
              width="10"
              height="228"
              rx="5"
              fill="#FFFFFF"
              fillOpacity="0.12"
            />
            {/* Manifold label & live gauge bar */}
            <text
              x="54"
              y="120"
              fill="#52B8FF"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="1.2"
            >
              RO STAGE 04
            </text>
            <text
              x="52"
              y="141"
              fill="#FFFFFF"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="13"
              fontWeight="700"
            >
              Membrane Core
            </text>

            {/* Internal membrane schematic bars */}
            <g opacity="0.88">
              <rect x="54" y="164" width="96" height="44" rx="8" fill="#051E47" stroke="#52B8FF" strokeOpacity="0.35" />
              <line x1="64" y1="178" x2="140" y2="178" stroke="#52B8FF" strokeWidth="2" strokeLinecap="round" />
              <line x1="64" y1="186" x2="128" y2="186" stroke="#1769D2" strokeWidth="2" strokeLinecap="round" />
              <line x1="64" y1="194" x2="136" y2="194" stroke="#52B8FF" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Pressure indicator pill */}
            <rect x="54" y="232" width="96" height="58" rx="10" fill="#FFFFFF" fillOpacity="0.09" />
            <text
              x="64"
              y="251"
              fill="#9CCDF8"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8.5"
            >
              LINE PRESSURE
            </text>
            <text
              x="64"
              y="274"
              fill="#FFFFFF"
              fontFamily="JetBrains Mono, monospace"
              fontSize="16"
              fontWeight="600"
            >
              120 PSI
            </text>
          </g>

          {/* CONDUIT 1: Feed Water Line (Primary Blue #1769D2) */}
          <g opacity={activeMode === 'bore' ? 0.35 : 1} className="transition-opacity duration-300">
            <path
              d="M 184 128 C 275 128, 285 96, 378 96 L 568 96"
              fill="none"
              stroke="#082D68"
              strokeOpacity="0.14"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M 184 128 C 275 128, 285 96, 378 96 L 568 96"
              fill="none"
              stroke="#1769D2"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 184 125 C 275 125, 285 93, 378 93 L 568 93"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.32"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Animated water stream */}
            <path
              d="M 184 128 C 275 128, 285 96, 378 96 L 568 96"
              fill="none"
              stroke="#52B8FF"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="16 24"
              className="nf-flow-dash nf-pipe-stream"
            />
            {/* Line label badge */}
            <g transform="translate(364, 62)">
              <rect width="174" height="24" rx="12" fill="#FFFFFF" stroke="#D7E4F2" />
              <circle cx="14" cy="12" r="4" fill="#1769D2" />
              <text
                x="24"
                y="15.5"
                fill="#10243A"
                fontFamily="JetBrains Mono, monospace"
                fontSize="9.5"
                fontWeight="600"
              >
                FEED • 1/4&quot; RO BLUE
              </text>
            </g>
          </g>

          {/* CONDUIT 2: Permeate Pure Line (Translucent White + Cyan Core) */}
          <g opacity={activeMode === 'bore' ? 0.35 : 1} className="transition-opacity duration-300">
            <path
              d="M 184 198 L 320 198 C 388 198, 398 184, 466 184 L 592 184"
              fill="none"
              stroke="#082D68"
              strokeOpacity="0.12"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M 184 198 L 320 198 C 388 198, 398 184, 466 184 L 592 184"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 184 198 L 320 198 C 388 198, 398 184, 466 184 L 592 184"
              fill="none"
              stroke="#A5D4FA"
              strokeWidth="16"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <path
              d="M 184 198 L 320 198 C 388 198, 398 184, 466 184 L 592 184"
              fill="none"
              stroke="#52B8FF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="18 22"
              className="nf-flow-dash-fast nf-pipe-stream"
            />
            <g transform="translate(352, 150)">
              <rect width="196" height="24" rx="12" fill="#FFFFFF" stroke="#52B8FF" />
              <circle cx="14" cy="12" r="4" fill="#52B8FF" />
              <text
                x="24"
                y="15.5"
                fill="#082D68"
                fontFamily="JetBrains Mono, monospace"
                fontSize="9.5"
                fontWeight="600"
              >
                PERMEATE • VIRGIN LLDPE
              </text>
            </g>
          </g>

          {/* CONDUIT 3: Reject / Drain Line (Deep Navy #082D68) */}
          <g opacity={activeMode === 'bore' ? 0.35 : 1} className="transition-opacity duration-300">
            <path
              d="M 184 268 C 258 268, 258 314, 344 314 L 408 314"
              fill="none"
              stroke="#082D68"
              strokeOpacity="0.14"
              strokeWidth="20"
              strokeLinecap="round"
            />
            <path
              d="M 184 268 C 258 268, 258 314, 344 314 L 408 314"
              fill="none"
              stroke="#082D68"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M 184 265 C 258 265, 258 311, 344 311 L 408 311"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M 184 268 C 258 268, 258 314, 344 314 L 408 314"
              fill="none"
              stroke="#52B8FF"
              strokeOpacity="0.7"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="10 26"
              className="nf-flow-dash nf-pipe-stream"
            />
            <g transform="translate(216, 332)">
              <rect width="170" height="24" rx="12" fill="#FFFFFF" stroke="#D7E4F2" />
              <circle cx="14" cy="12" r="4" fill="#082D68" />
              <text
                x="24"
                y="15.5"
                fill="#10243A"
                fontFamily="JetBrains Mono, monospace"
                fontSize="9.5"
                fontWeight="600"
              >
                REJECT • UV-SHIELD
              </text>
            </g>
          </g>

          {/* Push-Fit Collet Fittings on Manifold Ports */}
          {[128, 198, 268].map((cy, idx) => (
            <g key={cy}>
              {activeMode === 'seal' && (
                <circle
                  cx="180"
                  cy={cy}
                  r="18"
                  fill="none"
                  stroke="#52B8FF"
                  strokeWidth="2"
                  className="nf-pulse-ring"
                />
              )}
              <rect
                x="168"
                y={cy - 13}
                width="16"
                height="26"
                rx="4"
                fill="#FFFFFF"
                stroke="#082D68"
                strokeWidth="2"
              />
              <rect
                x="182"
                y={cy - 10}
                width="8"
                height="20"
                rx="2"
                fill={idx === 1 ? '#52B8FF' : '#1769D2'}
              />
            </g>
          ))}

          {/* Push-fit Callout Card (highlights in Seal mode) */}
          {activeMode === 'seal' && (
            <g transform="translate(208, 42)">
              <rect
                width="184"
                height="42"
                rx="10"
                fill="#082D68"
                filter="url(#nfSoftShadow)"
              />
              <text
                x="12"
                y="18"
                fill="#52B8FF"
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.5"
                fontWeight="600"
              >
                SHORE 52D COLLET GRIP
              </text>
              <text
                x="12"
                y="33"
                fill="#FFFFFF"
                fontFamily="Inter, sans-serif"
                fontSize="10.5"
                fontWeight="600"
              >
                Zero-slip EPDM O-ring seal
              </text>
            </g>
          )}

          {/* Bottom-Right Cross-Section Micrometer Inset */}
          <g
            transform="translate(422, 232)"
            filter="url(#nfSoftShadow)"
          >
            <rect
              width="196"
              height="156"
              rx="18"
              fill="#FFFFFF"
              stroke={activeMode === 'bore' ? '#1769D2' : '#D7E4F2'}
              strokeWidth={activeMode === 'bore' ? '2' : '1.25'}
            />
            <text
              x="16"
              y="24"
              fill="#1769D2"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
              fontWeight="600"
              letterSpacing="0.8"
            >
              CROSS-SECTION GAUGE
            </text>

            {/* Concentric tube profile */}
            <g transform="translate(58, 86)">
              <circle r="38" fill="#E3F3FF" stroke="#1769D2" strokeWidth="2.5" />
              <circle r="24" fill="#FFFFFF" stroke="#52B8FF" strokeWidth="2.2" />
              <circle r="15" fill="#1769D2" fillOpacity="0.12" />
              {/* Diameter crosshair */}
              <line x1="-43" y1="0" x2="43" y2="0" stroke="#082D68" strokeOpacity="0.25" strokeDasharray="3 3" />
              <line x1="0" y1="-43" x2="0" y2="43" stroke="#082D68" strokeOpacity="0.25" strokeDasharray="3 3" />
            </g>

            {/* Dimensional readouts */}
            <g fontFamily="JetBrains Mono, monospace">
              <text x="110" y="64" fill="#4C647E" fontSize="8.5">OUTER Ø</text>
              <text x="110" y="79" fill="#082D68" fontSize="12" fontWeight="700">6.35 mm</text>

              <text x="110" y="102" fill="#4C647E" fontSize="8.5">INNER BORE</text>
              <text x="110" y="117" fill="#1769D2" fontSize="12" fontWeight="700">4.32 mm</text>

              <text x="16" y="142" fill="#082D68" fontSize="8.5" fontWeight="600">
                TOLERANCE: ±0.05 mm
              </text>
            </g>
          </g>
        </svg>

        {/* Bottom inline engineering assurance strip inside card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-novaflow-border bg-white px-4 py-2.5 text-xs text-novaflow-muted"
        >
          <div className="flex items-center gap-2 font-medium text-novaflow-navy">
            <CheckCircle2 className="h-4 w-4 text-novaflow-blue" aria-hidden="true" />
            <span>Push-to-Connect Ready • John Guest &amp; DMfit Compatible</span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-novaflow-blue">
            BATCH TESTED 230 PSI
          </span>
        </motion.div>
      </div>
    </div>
  )
}

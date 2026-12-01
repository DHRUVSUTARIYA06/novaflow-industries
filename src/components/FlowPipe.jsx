import { useEffect, useId, useRef } from 'react'
import { ensureGsapPlugins, useReducedMotion } from '../utils/animations'
import { cn } from '../utils/cn'

const PIPE_PRESETS = {
  heroToProducts: {
    desktopViewBox: '0 0 1200 156',
    desktopPath: 'M 880 14 C 880 88, 320 68, 320 142',
    desktopStart: { x: 880, y: 14 },
    desktopEnd: { x: 320, y: 142 },
    mobileViewBox: '0 0 360 116',
    mobilePath: 'M 260 12 C 260 62, 100 54, 100 104',
    mobileStart: { x: 260, y: 12 },
    mobileEnd: { x: 100, y: 104 },
    labelCorner: 'top-left',
  },
  productsToApps: {
    desktopViewBox: '0 0 1200 156',
    desktopPath: 'M 320 14 C 320 88, 860 68, 860 142',
    desktopStart: { x: 320, y: 14 },
    desktopEnd: { x: 860, y: 142 },
    mobileViewBox: '0 0 360 116',
    mobilePath: 'M 100 12 C 100 62, 260 54, 260 104',
    mobileStart: { x: 100, y: 12 },
    mobileEnd: { x: 260, y: 104 },
    labelCorner: 'top-right',
  },
  aboutToContact: {
    desktopViewBox: '0 0 1200 156',
    desktopPath: 'M 600 14 C 600 84, 890 72, 890 142',
    desktopStart: { x: 600, y: 14 },
    desktopEnd: { x: 890, y: 142 },
    mobileViewBox: '0 0 360 116',
    mobilePath: 'M 180 12 C 180 62, 250 54, 250 104',
    mobileStart: { x: 180, y: 12 },
    mobileEnd: { x: 250, y: 104 },
    labelCorner: 'top-left',
  },
  heroCard: {
    desktopViewBox: '0 0 560 96',
    desktopPath: 'M 36 14 C 36 72, 520 26, 520 82',
    desktopStart: { x: 36, y: 14 },
    desktopEnd: { x: 520, y: 82 },
    mobileViewBox: '0 0 340 84',
    mobilePath: 'M 24 12 C 24 62, 314 22, 314 72',
    mobileStart: { x: 24, y: 12 },
    mobileEnd: { x: 314, y: 72 },
    labelCorner: 'top-right',
  },
}

function PipeFitting({ x, y, maxHeight, position, scale = 1 }) {
  const isTop = position === 'top'
  const w = (width) => width * scale
  const h = (height) => height * scale

  const flangeY = isTop ? 0 : maxHeight - h(6)
  const collarY = isTop ? h(4) : maxHeight - h(14)
  const ringY = isTop ? h(11) : y - h(5)

  return (
    <g aria-hidden="true">
      {/* Mounting flange anchored at section edge */}
      <rect
        x={x - w(18)}
        y={flangeY}
        width={w(36)}
        height={h(6)}
        rx={h(2)}
        fill="#082D68"
      />
      {/* Push-fit collet housing */}
      <rect
        x={x - w(13)}
        y={collarY}
        width={w(26)}
        height={h(10)}
        rx={h(3)}
        fill="#FFFFFF"
        stroke="#082D68"
        strokeWidth={1.8 * scale}
      />
      {/* Cyan grip collar */}
      <rect
        x={x - w(11)}
        y={ringY}
        width={w(22)}
        height={h(4)}
        rx={h(1.5)}
        fill="#52B8FF"
      />
    </g>
  )
}

function TubeLayers({
  uid,
  pathD,
  viewBox,
  startPoint,
  endPoint,
  showFittings,
  showSeam = true,
  scale = 1,
  reducedMotion,
  className,
}) {
  const outerStroke = 23 * scale
  const bodyStroke = 18 * scale
  const boreStroke = 10.5 * scale
  const scrollGlowStroke = 7 * scale
  const pulseStroke = 4.5 * scale
  const specularStroke = 3.2 * scale
  const bounceStroke = 1.6 * scale
  const maxHeight = viewBox.split(' ')[3]

  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      className={cn('block h-auto w-full select-none overflow-visible', className)}
      aria-hidden="true"
    >
      <defs>
        {/* Cylindrical tube base gradient */}
        <linearGradient id={`nf-body-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1769D2" />
          <stop offset="50%" stopColor="#1D78EA" />
          <stop offset="100%" stopColor="#1356B0" />
        </linearGradient>

        {/* Scroll-lit fluid core gradient */}
        <linearGradient id={`nf-core-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#52B8FF" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#94D8FF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#52B8FF" stopOpacity="0.8" />
        </linearGradient>

        {/* Subtle cyan aura glow */}
        <filter id={`nf-glow-${uid}`} x="-20%" y="-30%" width="140%" height="160%">
          <feGaussianBlur stdDeviation={3.5 * scale} result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Soft surface elevation shadow */}
        <filter id={`nf-shadow-${uid}`} x="-15%" y="-25%" width="130%" height="160%">
          <feDropShadow
            dx={0}
            dy={5 * scale}
            stdDeviation={5 * scale}
            floodColor="#082D68"
            floodOpacity="0.2"
          />
        </filter>
      </defs>

      {/* Subtle architectural section seam line behind the flexible tube */}
      {showSeam && (
        <line
          x1="0"
          y1={Number(maxHeight) / 2}
          x2={viewBox.split(' ')[2]}
          y2={Number(maxHeight) / 2}
          stroke="#D7E4F2"
          strokeWidth={1}
          strokeDasharray="6 6"
          opacity="0.7"
        />
      )}

      {/* Flexible extruded tube stack */}
      <g filter={`url(#nf-shadow-${uid})`}>
        {/* 1. Outer polymer rim edge (#082D68) */}
        <path
          d={pathD}
          fill="none"
          stroke="#082D68"
          strokeWidth={outerStroke}
          strokeLinecap="round"
        />

        {/* 2. Primary blue LLDPE tube surface (#1769D2) */}
        <path
          d={pathD}
          fill="none"
          stroke={`url(#nf-body-${uid})`}
          strokeWidth={bodyStroke}
          strokeLinecap="round"
        />

        {/* 3. Translucent inner bore shadow */}
        <path
          d={pathD}
          fill="none"
          stroke="#082D68"
          strokeOpacity="0.34"
          strokeWidth={boreStroke}
          strokeLinecap="round"
        />

        {/* 4. ScrollTrigger progressive cyan flow illumination */}
        <path
          d={pathD}
          fill="none"
          stroke={`url(#nf-core-${uid})`}
          strokeWidth={scrollGlowStroke}
          strokeLinecap="round"
          filter={`url(#nf-glow-${uid})`}
          className="nf-flowpipe-scroll-core"
          style={reducedMotion ? { opacity: 0.72 } : undefined}
        />

        {/* 5. Continuous subtle traveling light filament inside the bore */}
        <path
          d={pathD}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={reducedMotion ? 0.25 : 0.78}
          strokeWidth={pulseStroke}
          strokeLinecap="round"
          strokeDasharray={reducedMotion ? 'none' : `${36 * scale} ${128 * scale}`}
          data-dash-period={164 * scale}
          className="nf-flowpipe-light-pulse"
        />

        {/* 6. Cylindrical top-left plastic specular ridge */}
        <g transform={`translate(${-2.2 * scale}, ${-3.2 * scale})`}>
          <path
            d={pathD}
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.52"
            strokeWidth={specularStroke}
            strokeLinecap="round"
          />
        </g>

        {/* 7. Bottom cyan edge bounce highlight */}
        <g transform={`translate(${1.6 * scale}, ${3.6 * scale})`}>
          <path
            d={pathD}
            fill="none"
            stroke="#52B8FF"
            strokeOpacity="0.45"
            strokeWidth={bounceStroke}
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Push-fit section anchor couplers */}
      {showFittings && startPoint && endPoint && (
        <>
          <PipeFitting
            x={startPoint.x}
            y={startPoint.y}
            maxHeight={Number(maxHeight)}
            position="top"
            scale={scale}
          />
          <PipeFitting
            x={endPoint.x}
            y={endPoint.y}
            maxHeight={Number(maxHeight)}
            position="bottom"
            scale={scale}
          />
        </>
      )}
    </svg>
  )
}

/**
 * Reusable signature animated RO tubing conduit component.
 * Renders a layered 3D-shaded flexible plastic tube with GSAP ScrollTrigger
 * fluid illumination and subtle internal light movement.
 */
export function FlowPipe({
  variant = 'heroToProducts',
  desktopPath,
  mobilePath,
  desktopViewBox,
  mobileViewBox,
  startPoint,
  endPoint,
  mobileStartPoint,
  mobileEndPoint,
  direction = 'forward',
  label,
  showFittings = true,
  showSeam = true,
  scrollMode = 'scrub',
  contained = false,
  topBg = 'bg-novaflow-bg',
  bottomBg = 'bg-white',
  reducedMotion: reducedMotionOverride,
  className,
}) {
  const rootRef = useRef(null)
  const rawId = useId()
  const uid = rawId.replace(/:/g, '')
  const systemReducedMotion = useReducedMotion()
  const reducedMotion =
    typeof reducedMotionOverride === 'boolean'
      ? reducedMotionOverride
      : systemReducedMotion

  const preset = PIPE_PRESETS[variant] || PIPE_PRESETS.heroToProducts
  const resolvedDesktopPath = desktopPath || preset.desktopPath
  const resolvedMobilePath = mobilePath || preset.mobilePath
  const resolvedDesktopViewBox = desktopViewBox || preset.desktopViewBox
  const resolvedMobileViewBox = mobileViewBox || preset.mobileViewBox
  const resolvedDesktopStart = startPoint || preset.desktopStart
  const resolvedDesktopEnd = endPoint || preset.desktopEnd
  const resolvedMobileStart = mobileStartPoint || preset.mobileStart
  const resolvedMobileEnd = mobileEndPoint || preset.mobileEnd
  const labelCorner = preset.labelCorner || 'top-left'

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return undefined

    const { gsap } = ensureGsapPlugins()
    const ctx = gsap.context(() => {
      const scrollCores = gsap.utils.toArray('.nf-flowpipe-scroll-core')
      scrollCores.forEach((pathEl) => {
        if (scrollMode === 'ambient') {
          gsap.set(pathEl, {
            strokeDasharray: 'none',
            strokeDashoffset: 0,
            opacity: 0.85,
          })
          gsap.to(pathEl, {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          })
          return
        }

        const length =
          typeof pathEl.getTotalLength === 'function'
            ? pathEl.getTotalLength() || 900
            : 900

        gsap.set(pathEl, {
          strokeDasharray: length,
          strokeDashoffset: length,
        })

        gsap.to(pathEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top 92%',
            end: 'bottom 68%',
            scrub: 0.65,
          },
        })
      })

      const pulsePaths = gsap.utils.toArray('.nf-flowpipe-light-pulse')
      pulsePaths.forEach((pulseEl) => {
        const period = Number(pulseEl.dataset.dashPeriod) || 164
        const offsetDirection = direction === 'reverse' ? period : -period

        gsap.to(pulseEl, {
          strokeDashoffset: offsetDirection,
          duration: 3.2,
          ease: 'none',
          repeat: -1,
        })
      })
    }, rootRef)

    return () => ctx.revert()
  }, [direction, reducedMotion, resolvedDesktopPath, resolvedMobilePath, scrollMode])

  return (
    <div
      ref={rootRef}
      data-flowpipe-variant={variant}
      className={cn(
        'relative w-full overflow-hidden',
        className,
      )}
      aria-hidden={!label}
    >
      {/* Split background layer seamlessly bridging adjacent section colors */}
      {!contained && (
        <div className="pointer-events-none absolute inset-0 flex flex-col" aria-hidden="true">
          <div className={cn('h-1/2 w-full', topBg)} />
          <div className={cn('h-1/2 w-full', bottomBg)} />
        </div>
      )}

      {/* Centered container bounded to avoid horizontal overflow */}
      <div
        className={cn(
          'relative z-10 w-full',
          !contained && 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8',
        )}
      >
        {/* Desktop & Tablet Responsive Curved Pipe */}
        <div className="hidden md:block">
          <TubeLayers
            uid={`${uid}-desktop`}
            pathD={resolvedDesktopPath}
            viewBox={resolvedDesktopViewBox}
            startPoint={resolvedDesktopStart}
            endPoint={resolvedDesktopEnd}
            showFittings={showFittings}
            showSeam={showSeam}
            scale={1}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Mobile Responsive Curved Pipe */}
        <div className="block md:hidden">
          <TubeLayers
            uid={`${uid}-mobile`}
            pathD={resolvedMobilePath}
            viewBox={resolvedMobileViewBox}
            startPoint={resolvedMobileStart}
            endPoint={resolvedMobileEnd}
            showFittings={showFittings}
            showSeam={showSeam}
            scale={0.72}
            reducedMotion={reducedMotion}
          />
        </div>

        {label && (
          <div
            className={cn(
              'pointer-events-none absolute top-3 z-20 hidden sm:flex',
              labelCorner === 'top-right' ? 'right-6 lg:right-10' : 'left-6 lg:left-10',
            )}
          >
            <span className="rounded-full border border-novaflow-border bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-industrial text-novaflow-navy shadow-card-subtle backdrop-blur-sm">
              {label}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

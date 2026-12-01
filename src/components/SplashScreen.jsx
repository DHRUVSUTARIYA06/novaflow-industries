import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import novaFlowCompanyLogo from '../assets/novaflow-company-logo.webp'
import { MOTION_EASE, useReducedMotion } from '../utils/animations'
import { cn } from '../utils/cn'

const NORMAL_MIN_DURATION_MS = 820
const REDUCED_MIN_DURATION_MS = 180
const NORMAL_MAX_DURATION_MS = 1350
const REDUCED_MAX_DURATION_MS = 450
const NORMAL_READY_HOLD_MS = 120
const REDUCED_READY_HOLD_MS = 40
const NORMAL_EXIT_DURATION_S = 0.42
const REDUCED_EXIT_DURATION_S = 0.16

const RING_RADIUS = 96
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS
const ORBIT_SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]

/**
 * Startup flash screen featuring a circular NovaFlow Industries logo framed
 * by an animated circular loader ring with sparks and a smooth reveal transition.
 */
export function SplashScreen({ onExitStart, onComplete }) {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState('loading') // 'loading' | 'exiting' | 'done'
  const [progress, setProgress] = useState(0)
  const logoImgRef = useRef(null)
  const logoReadyRef = useRef(false)

  useEffect(() => {
    if (logoImgRef.current?.complete) {
      logoReadyRef.current = true
    }
  }, [])

  useEffect(() => {
    if (phase !== 'loading') return undefined

    let cancelled = false
    let rafId = 0
    let readyHoldTimer = 0
    const startTime = performance.now()

    const minDuration = reduceMotion
      ? REDUCED_MIN_DURATION_MS
      : NORMAL_MIN_DURATION_MS
    const maxDuration = reduceMotion
      ? REDUCED_MAX_DURATION_MS
      : NORMAL_MAX_DURATION_MS
    const readyHold = reduceMotion
      ? REDUCED_READY_HOLD_MS
      : NORMAL_READY_HOLD_MS

    const tick = (now) => {
      if (cancelled) return

      const elapsed = now - startTime
      const rawRatio = Math.min(elapsed / minDuration, 1)
      const eased = 1 - Math.pow(1 - rawRatio, 3)

      const isDocumentReady =
        typeof document === 'undefined' || document.readyState === 'complete'
      const isReady =
        (isDocumentReady && logoReadyRef.current) || elapsed >= maxDuration

      if (elapsed >= minDuration && isReady) {
        setProgress(100)
        readyHoldTimer = window.setTimeout(() => {
          if (!cancelled) {
            setPhase('exiting')
            onExitStart?.()
          }
        }, readyHold)
        return
      }

      const cappedProgress = Math.min(Math.round(eased * 94), 95)
      setProgress((prev) => (cappedProgress > prev ? cappedProgress : prev))
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId)
      window.clearTimeout(readyHoldTimer)
    }
  }, [onExitStart, phase, reduceMotion])

  useEffect(() => {
    if (phase !== 'exiting') return undefined

    const fallbackDelay = Math.round(
      (reduceMotion ? REDUCED_EXIT_DURATION_S : NORMAL_EXIT_DURATION_S) * 1000 +
        140,
    )
    const fallbackTimer = window.setTimeout(() => {
      setPhase('done')
    }, fallbackDelay)

    return () => window.clearTimeout(fallbackTimer)
  }, [phase, reduceMotion])

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.()
    }
  }, [phase, onComplete])

  if (phase === 'done') {
    return null
  }

  const isExiting = phase === 'exiting'
  const exitDuration = reduceMotion
    ? REDUCED_EXIT_DURATION_S
    : NORMAL_EXIT_DURATION_S
  const dashOffset = RING_CIRCUMFERENCE * (1 - progress / 100)
  const sparkDeg = (progress / 100) * 360

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading NovaFlow Industries website"
      data-testid="splash-screen"
      initial={false}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: exitDuration, ease: MOTION_EASE }}
      onAnimationComplete={() => {
        if (phase === 'exiting') {
          setPhase('done')
        }
      }}
      className={cn(
        'fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-[#F6FAFF] to-novaflow-bg px-6',
        isExiting ? 'pointer-events-none' : 'pointer-events-auto',
      )}
    >
      {/* Subtle blueprint texture + central ambient aura */}
      <div
        className="pointer-events-none absolute inset-0 bg-blueprint-grid bg-grid-32 opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(82,184,255,0.22)_0%,rgba(23,105,210,0.08)_46%,transparent_74%)]"
        aria-hidden="true"
      />

      {/* Centered Circular Spark Loader + Round Logo */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0.9, scale: 0.95 }}
        animate={
          isExiting
            ? reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.06 }
            : { opacity: 1, scale: 1 }
        }
        transition={{
          duration: isExiting ? exitDuration : 0.28,
          ease: MOTION_EASE,
        }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative flex h-60 w-60 items-center justify-center sm:h-64 sm:w-64">
          {/* Concentric Pulse Halo Rings around Logo */}
          {!reduceMotion && (
            <>
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.84, opacity: 0.5 }}
                animate={{ scale: [0.84, 1.24], opacity: [0.48, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="pointer-events-none absolute h-52 w-52 rounded-full border border-novaflow-blue/35 sm:h-56 sm:w-56"
              />
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.88, opacity: 0.4 }}
                animate={{ scale: [0.88, 1.38], opacity: [0.38, 0] }}
                transition={{
                  duration: 1.6,
                  delay: 0.45,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="pointer-events-none absolute h-52 w-52 rounded-full border border-novaflow-cyan/40 sm:h-56 sm:w-56"
              />
            </>
          )}

          {/* Orbiting Spark Ring around the Circular Logo */}
          {!reduceMotion && (
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'linear' }}
              className="pointer-events-none absolute h-60 w-60 rounded-full sm:h-64 sm:w-64"
            >
              {ORBIT_SPARK_ANGLES.map((angle, index) => (
                <div
                  key={angle}
                  className="absolute inset-0"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <span
                    className={cn(
                      'absolute top-0.5 left-1/2 -translate-x-1/2 rounded-full',
                      index % 2 === 0
                        ? 'h-1.5 w-1.5 bg-novaflow-cyan shadow-[0_0_10px_#52B8FF]'
                        : 'h-1 w-1 bg-novaflow-blue/80 shadow-[0_0_6px_rgba(23,105,210,0.75)]',
                    )}
                  />
                  {index % 2 === 0 && (
                    <span className="absolute -top-1.5 left-1/2 h-2 w-px -translate-x-1/2 bg-gradient-to-t from-novaflow-cyan/70 to-transparent" />
                  )}
                </div>
              ))}
            </motion.div>
          )}

          {/* Circular Progress Arc & Glowing Lead Spark */}
          <svg
            viewBox="0 0 220 220"
            className="pointer-events-none absolute h-56 w-56 -rotate-90 sm:h-60 sm:w-60"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="nf-splash-ring-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#082D68" />
                <stop offset="55%" stopColor="#1769D2" />
                <stop offset="100%" stopColor="#52B8FF" />
              </linearGradient>
              <filter
                id="nf-spark-glow"
                x="-60%"
                y="-60%"
                width="220%"
                height="220%"
              >
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Track Circle */}
            <circle
              cx="110"
              cy="110"
              r={RING_RADIUS}
              fill="none"
              stroke="#D7E4F2"
              strokeOpacity="0.65"
              strokeWidth="3.5"
            />

            {/* Animated Loader Arc */}
            <circle
              cx="110"
              cy="110"
              r={RING_RADIUS}
              fill="none"
              stroke="url(#nf-splash-ring-gradient)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              filter="url(#nf-spark-glow)"
            />

            {/* Orbiting Spark Tip locked to Arc Progress */}
            {progress > 0 && (
              <g transform={`rotate(${sparkDeg} 110 110)`}>
                <circle
                  cx={110 + RING_RADIUS}
                  cy="110"
                  r="8"
                  fill="#52B8FF"
                  fillOpacity="0.28"
                />
                <circle
                  cx={110 + RING_RADIUS}
                  cy="110"
                  r="4"
                  fill="#52B8FF"
                  filter="url(#nf-spark-glow)"
                />
                <circle
                  cx={110 + RING_RADIUS}
                  cy="110"
                  r="1.8"
                  fill="#FFFFFF"
                />
                <path
                  d={`M${110 + RING_RADIUS - 7} 110 H${110 + RING_RADIUS + 7} M${110 + RING_RADIUS} 103 V117`}
                  stroke="#FFFFFF"
                  strokeOpacity="0.85"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>
            )}
          </svg>

          {/* Round Logo Medallion in Exact Center */}
          <div
            data-testid="splash-logo-circle"
            className="relative z-10 flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-2 border-novaflow-border/85 bg-white p-4 shadow-[0_14px_38px_-10px_rgba(8,45,104,0.18),0_0_28px_rgba(82,184,255,0.22)] sm:h-44 sm:w-44 sm:p-5"
          >
            <img
              ref={logoImgRef}
              src={novaFlowCompanyLogo}
              alt="NovaFlow Industries — Manufacturing of RO Pipe"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              onLoad={() => {
                logoReadyRef.current = true
              }}
              onError={() => {
                logoReadyRef.current = true
              }}
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>

        {/* Clean Loading Status Pill below Circular Loader */}
        <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-novaflow-border/80 bg-white/90 px-4 py-1.5 text-xs shadow-sm backdrop-blur-sm">
          <span className="inline-flex items-center gap-2 font-medium text-novaflow-muted">
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                progress >= 100
                  ? 'bg-emerald-500'
                  : 'animate-pulse bg-novaflow-blue',
              )}
              aria-hidden="true"
            />
            {progress >= 100 ? 'Website Ready' : 'Loading Website...'}
          </span>
          <span
            className="h-3 w-px bg-novaflow-border"
            aria-hidden="true"
          />
          <span className="font-mono font-semibold tabular-nums text-novaflow-navy">
            {progress}%
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

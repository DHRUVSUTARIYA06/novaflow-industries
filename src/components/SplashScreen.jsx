import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import novaFlowCompanyLogo from '../assets/novaflow-company-logo.webp'
import { MOTION_EASE, useReducedMotion } from '../utils/animations'
import { cn } from '../utils/cn'

const NORMAL_MIN_DURATION_MS = 680
const REDUCED_MIN_DURATION_MS = 180
const NORMAL_MAX_DURATION_MS = 1200
const REDUCED_MAX_DURATION_MS = 450
const NORMAL_READY_HOLD_MS = 110
const REDUCED_READY_HOLD_MS = 40
const NORMAL_EXIT_DURATION_S = 0.26
const REDUCED_EXIT_DURATION_S = 0.14

/**
 * Fast startup splash screen displaying the centered NovaFlow Industries logo
 * and loading progress before revealing the site.
 */
export function SplashScreen({ onComplete }) {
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
  }, [phase, reduceMotion])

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
      {/* Subtle blueprint texture matching main brand theme */}
      <div
        className="pointer-events-none absolute inset-0 bg-blueprint-grid bg-grid-32 opacity-50"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-novaflow-cyan/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Centered Logo & Fast Load Progress Card */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0.9, scale: 0.97 }}
        animate={
          isExiting
            ? reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.985, y: -6 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{
          duration: isExiting ? exitDuration : 0.24,
          ease: MOTION_EASE,
        }}
        className="relative z-10 w-full max-w-[310px] overflow-hidden rounded-3xl border border-novaflow-border/90 bg-white/95 shadow-card-elevated sm:max-w-[350px]"
      >
        {/* Top brand accent strip */}
        <div
          className="h-1 w-full bg-gradient-to-r from-novaflow-navy via-novaflow-blue to-novaflow-cyan"
          aria-hidden="true"
        />

        <div className="flex flex-col items-center px-7 pt-7 pb-6 text-center sm:px-8 sm:pt-8 sm:pb-7">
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
            className="h-24 w-auto object-contain sm:h-28"
          />

          {/* Loading Progress Bar */}
          <div className="mt-6 w-full">
            <div className="h-1.5 w-full overflow-hidden rounded-full border border-novaflow-border/60 bg-novaflow-bg">
              <div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-novaflow-navy via-novaflow-blue to-novaflow-cyan transition-transform duration-100 ease-out"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-2 font-medium text-novaflow-muted">
                <span
                  className={cn(
                    'h-2 w-2 rounded-full',
                    progress >= 100
                      ? 'bg-emerald-500'
                      : 'bg-novaflow-blue animate-pulse',
                  )}
                  aria-hidden="true"
                />
                {progress >= 100 ? 'Website Ready' : 'Loading Website...'}
              </span>
              <span className="font-mono font-semibold tabular-nums text-novaflow-navy">
                {progress}%
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

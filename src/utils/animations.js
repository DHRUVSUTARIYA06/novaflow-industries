import { useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let isScrollTriggerRegistered = false

/**
 * Registers GSAP ScrollTrigger once across the client application.
 */
export function ensureGsapPlugins() {
  if (!isScrollTriggerRegistered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger)
    isScrollTriggerRegistered = true
  }
  return { gsap, ScrollTrigger }
}

/**
 * Checks whether the user prefers reduced motion at the OS/browser level.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function subscribeReducedMotion(callback) {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {}
  }
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY)
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

/**
 * React hook subscribing reactively to `prefers-reduced-motion`.
 */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => false,
  )
}

/**
 * Shared Framer Motion presets calibrated for crisp industrial micro-interactions.
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1]

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: MOTION_EASE,
    },
  }),
}

export const staggerContainerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
}

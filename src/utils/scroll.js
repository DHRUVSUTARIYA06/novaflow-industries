import { prefersReducedMotion } from './animations'

let savedScrollState = null

/**
 * Locks background scrolling across <html> and <body> while preserving
 * the exact scroll offset and preventing scrollbar layout shift.
 */
export function lockPageScroll() {
  if (typeof document === 'undefined' || savedScrollState) return

  const html = document.documentElement
  const body = document.body
  const scrollY = window.scrollY
  const scrollbarWidth = window.innerWidth - html.clientWidth

  savedScrollState = {
    scrollY,
    htmlOverflow: html.style.overflow,
    htmlScrollBehavior: html.style.scrollBehavior,
    bodyOverflow: body.style.overflow,
    bodyPosition: body.style.position,
    bodyTop: body.style.top,
    bodyLeft: body.style.left,
    bodyRight: body.style.right,
    bodyWidth: body.style.width,
    bodyPaddingRight: body.style.paddingRight,
  }

  html.style.overflow = 'hidden'
  html.style.scrollBehavior = 'auto'
  body.style.overflow = 'hidden'
  body.style.position = 'fixed'
  body.style.top = `-${scrollY}px`
  body.style.left = '0'
  body.style.right = '0'
  body.style.width = '100%'
  if (scrollbarWidth > 0) {
    body.style.paddingRight = `${scrollbarWidth}px`
  }
}

/**
 * Restores background page scrolling and returns synchronously to the saved offset.
 */
export function unlockPageScroll() {
  if (typeof document === 'undefined' || !savedScrollState) return

  const html = document.documentElement
  const body = document.body
  const state = savedScrollState
  savedScrollState = null

  html.style.overflow = state.htmlOverflow
  body.style.overflow = state.bodyOverflow
  body.style.position = state.bodyPosition
  body.style.top = state.bodyTop
  body.style.left = state.bodyLeft
  body.style.right = state.bodyRight
  body.style.width = state.bodyWidth
  body.style.paddingRight = state.bodyPaddingRight

  html.style.scrollBehavior = 'auto'
  window.scrollTo({ top: state.scrollY, behavior: 'auto' })
  html.style.scrollBehavior = state.htmlScrollBehavior
}

/**
 * Smoothly scrolls to a hash section while accounting for sticky header height.
 */
export function scrollToSection(href, offset = 72) {
  if (typeof window === 'undefined' || !href) return false

  if (!href.startsWith('#')) {
    window.location.assign(href)
    return true
  }

  const targetId = href.slice(1)
  if (targetId === 'home') {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    })
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', href)
    }
    return true
  }

  const targetElement = document.getElementById(targetId)
  if (!targetElement) return false

  const elementTop = targetElement.getBoundingClientRect().top + window.scrollY
  const destinationY = Math.max(0, elementTop - offset)

  window.scrollTo({
    top: destinationY,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })

  if (window.history?.replaceState) {
    window.history.replaceState(null, '', href)
  }

  return true
}

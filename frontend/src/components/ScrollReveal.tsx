"use client"

import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { gsap } from 'gsap'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  stagger?: number
  targetSelector?: string
  y?: number
  start?: string
}

function ScrollReveal({
  children,
  className,
  delay = 0,
  duration = 1,
  stagger = 0.12,
  targetSelector = '[data-reveal-item]',
  y = 100,
  start = 'top 85%',
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLElement | null>(null)

  useLayoutEffect(() => {
    const element = elementRef.current

    if (!element) {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      element.querySelectorAll(targetSelector).forEach((target) => {
        if (target instanceof HTMLElement) {
          target.style.opacity = '1'
          target.style.transform = 'none'
        }
      })
      return undefined
    }

    gsap.registerPlugin(ScrollTrigger)

    const targets = Array.from(
      element.querySelectorAll<HTMLElement>(targetSelector),
    )
    const animatedTargets = targets.length > 0 ? targets : [element]

    const context = gsap.context(() => {
      gsap.set(animatedTargets, {
        opacity: 0,
        y,
      })

      gsap.to(animatedTargets, {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: 'power3.out',
        overwrite: 'auto',
        stagger,
        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: 'play none none none',
          once: true,
          invalidateOnRefresh: true,
        },
      })
    }, elementRef)

    return () => {
      context.revert()
    }
  }, [delay, duration, start, y])

  return (
    <section
      ref={elementRef}
      className={className}
      style={{
        willChange: 'opacity, transform',
      }}
    > 
      {children}
    </section>
  )
}

export default ScrollReveal
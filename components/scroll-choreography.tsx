'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

/**
 * Progressive-enhancement GSAP scroll choreography.
 * Runs only when `(prefers-reduced-motion: no-preference)` and uses compositor-only properties.
 */
export function ScrollChoreography() {
  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Gentle Hero backdrop scrub on desktop viewports
      const heroImage = document.querySelector<HTMLElement>('[data-hero-parallax]')
      const heroSection = document.getElementById('top')
      if (heroImage && heroSection && window.matchMedia('(min-width: 768px)').matches) {
        gsap.fromTo(
          heroImage,
          { scale: 1.02, yPercent: 0 },
          {
            scale: 1.09,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      }

      // Editorial section reveal hooks
      const blocks = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      blocks.forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        })
      })

      // Subtle architectural stagger groups on desktop/tablet
      const groups = gsap.utils.toArray<HTMLElement>('[data-reveal-group]')
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]')
        if (items.length === 0) return
        gsap.from(items, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        })
      })
    })

    return () => {
      mm.revert()
    }
  }, [])

  return null
}

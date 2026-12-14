'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ButtonLink } from '@/components/button'
import { Wordmark } from '@/components/wordmark'
import { cn } from '@/lib/utils'

const MOBILE_MENU_ID = 'mobile-navigation-drawer'

const navLinks = [
  { id: 'train', label: 'Train' },
  { id: 'week', label: 'Week' },
  { id: 'coaches', label: 'Coaches' },
  { id: 'membership', label: 'Membership' },
] as const

type SectionId = (typeof navLinks)[number]['id']

export function Navbar({ onHomePage = true }: { onHomePage?: boolean }) {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionId>('train')
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  const hrefFor = (id: string) => (onHomePage ? `#${id}` : `/#${id}`)

  useEffect(() => {
    if (!onHomePage) return
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setActiveSection(visible[0].target.id as SectionId)
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [onHomePage])

  useEffect(() => {
    if (!open) return
    firstLinkRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onBreakpoint = (event: MediaQueryListEvent) => event.matches && setOpen(false)

    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-5 min-[360px]:gap-4 sm:px-8 lg:gap-8"
      >
        <Link
          href={onHomePage ? '#top' : '/'}
          aria-label="NovaFit Fitness Studio, home"
          className="inline-flex min-h-11 shrink-0 items-center rounded-sm"
        >
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const isActive = onHomePage && activeSection === link.id
            return (
              <li key={link.id}>
                <a
                  href={hrefFor(link.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-sm text-sm font-medium transition-colors hover:text-foreground',
                    isActive ? 'font-semibold text-foreground' : 'text-muted-foreground',
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="sr-only">(current section)</span>}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute bottom-1.5 left-0 h-0.5 bg-accent transition-all duration-200',
                      isActive ? 'w-full' : 'w-0',
                    )}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2 min-[360px]:gap-3">
          <ButtonLink
            href={hrefFor('trial')}
            size="sm"
            className="px-2.5 text-[11px] tracking-[0.04em] min-[360px]:px-3 min-[360px]:text-xs min-[360px]:tracking-[0.08em] sm:px-4"
          >
            Book a Trial
          </ButtonLink>
          <button
            ref={toggleRef}
            id="mobile-menu-toggle"
            data-testid="mobile-menu-toggle"
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-sm border border-border-strong text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id={MOBILE_MENU_ID}
        hidden={!open}
        className="border-t border-border bg-background lg:hidden"
      >
        <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-between px-5 py-6 sm:px-8">
          <ul className="flex flex-col">
            {navLinks.map((link, index) => {
              const isActive = onHomePage && activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={hrefFor(link.id)}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'font-display-tight flex items-center justify-between border-b border-border py-5 text-3xl font-extrabold uppercase transition-colors hover:text-accent',
                      isActive ? 'text-accent' : 'text-foreground',
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Current
                      </span>
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="pt-6">
            <ButtonLink href={hrefFor('trial')} size="lg" onClick={() => setOpen(false)} className="w-full">
              Book a Trial
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  )
}

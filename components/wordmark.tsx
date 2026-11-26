import { cn } from '@/lib/utils'

export type BrandTone = 'auto' | 'dark' | 'light'

export function BrandMark({
  className,
  tone = 'auto',
  variant = 'mark',
}: {
  className?: string
  tone?: BrandTone
  variant?: 'mark' | 'badge'
}) {
  if (variant === 'badge') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className={cn('size-8 shrink-0', className)}
      >
        <rect width="32" height="32" rx="6" fill="#0A0A0A" />
        <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="5.25" stroke="#262626" strokeWidth="1.5" />
        <path d="M4.5 25L7 7h5l6.4 18H14l-3.9-10.9L8.5 25H4.5Z" fill="#F2F4EF" />
        <path d="M20.8 25L23.3 7l4.7-1.6L25.3 25h-4.5Z" fill="#B7F34A" />
      </svg>
    )
  }

  const primaryFill = tone === 'light' ? '#0A0A0A' : tone === 'dark' ? '#F2F4EF' : 'currentColor'
  const accentFill = tone === 'light' ? '#4F7D08' : '#B7F34A'

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn('size-7 shrink-0', className)}
    >
      <path d="M3 26L5.8 6h5.6l7.2 20h-4.8L9.4 13.8 7.6 26H3Z" fill={primaryFill} />
      <path d="M21.2 26L24 6l5.2-1.8L26.2 26h-5Z" fill={accentFill} />
    </svg>
  )
}

export function Wordmark({
  className,
  tone = 'auto',
}: {
  className?: string
  tone?: BrandTone
}) {
  const isLight = tone === 'light'

  return (
    <span
      className={cn(
        'font-display-tight inline-flex shrink-0 items-center gap-[0.34em] whitespace-nowrap text-[1.375rem] font-extrabold uppercase leading-none tracking-[-0.015em] select-none',
        isLight ? 'text-[#0A0A0A]' : 'text-foreground',
        className,
      )}
    >
      <BrandMark
        tone={tone}
        variant={isLight ? 'badge' : 'mark'}
        className={isLight ? 'h-[1.06em] w-[1.06em]' : 'h-[0.94em] w-[0.94em]'}
      />
      <span>
        Nova<span className={isLight ? 'text-[#4F7D08]' : 'text-accent'}>Fit</span>
      </span>
    </span>
  )
}

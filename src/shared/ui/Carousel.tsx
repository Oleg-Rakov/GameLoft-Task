import { PropsWithChildren, useRef, KeyboardEvent } from 'react'

type Props = PropsWithChildren<{
  ariaLabel?: string
  gap?: string
  className?: string
}>

export default function Carousel({
  children,
  ariaLabel = 'Carousel',
  gap = '1.5rem',
  className = '',
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollPage = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' })
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') scrollPage(-1)
    if (e.key === 'ArrowRight') scrollPage(1)
  }

  return (
    <div className={`relative ${className}`} style={{ ['--gap' as any]: gap }}>
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="flex snap-x snap-mandatory gap-[var(--gap)] overflow-x-auto scroll-smooth px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      <button
        type="button"
        aria-label="Previous"
        onClick={() => scrollPage(-1)}
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border bg-white/90 px-3 py-2 text-sm shadow-sm backdrop-blur hover:bg-white sm:block"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next"
        onClick={() => scrollPage(1)}
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border bg-white/90 px-3 py-2 text-sm shadow-sm backdrop-blur hover:bg-white sm:block"
      >
        ›
      </button>
    </div>
  )
}

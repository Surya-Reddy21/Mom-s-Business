import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)}>{children}</div>
}

export function Section({
  children,
  className,
  tone = 'plain',
  ...rest
}: {
  children: ReactNode
  className?: string
  tone?: 'plain' | 'parchment' | 'maroon'
  'aria-labelledby'?: string
}) {
  const tones = {
    plain: '',
    parchment: 'bg-parchment/60',
    maroon: 'bg-maroon-900 text-white',
  }
  return (
    <section className={cn('py-12 sm:py-16 lg:py-20', tones[tone], className)} {...rest}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  inverse,
}: {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  action?: ReactNode
  inverse?: boolean
}) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'items-center text-center sm:flex-col sm:items-center',
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <p className={cn('mb-2 text-xs font-semibold tracking-[0.2em] uppercase', inverse ? 'text-gold-300' : 'text-gold-700')}>
            {eyebrow}
          </p>
        )}
        <h2 id={id} className={cn('font-display text-3xl leading-tight sm:text-4xl', inverse ? 'text-white' : 'text-maroon-800')}>
          {title}
        </h2>
        {description && <p className={cn('mt-3 text-base leading-relaxed', inverse ? 'text-white/80' : 'text-ink-soft')}>{description}</p>}
      </div>
      {action}
    </div>
  )
}

export function Badge({
  children,
  tone = 'gold',
  className,
}: {
  children: ReactNode
  tone?: 'gold' | 'maroon' | 'leaf' | 'neutral'
  className?: string
}) {
  const tones = {
    gold: 'bg-gold-100 text-gold-700',
    maroon: 'bg-maroon-700 text-white',
    leaf: 'bg-leaf-100 text-leaf-800',
    neutral: 'bg-parchment text-ink-soft',
  }
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide', tones[tone], className)}>
      {children}
    </span>
  )
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <header className="border-b border-parchment bg-linear-to-b from-blush/60 to-cream">
      <Container className="py-10 sm:py-14">
        {eyebrow && <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-gold-700 uppercase">{eyebrow}</p>}
        <h1 className="font-display text-4xl text-maroon-800 sm:text-5xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{description}</p>}
        {children}
      </Container>
    </header>
  )
}

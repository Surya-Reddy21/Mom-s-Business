import { cn } from '@/utils/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'gold' | 'ghost' | 'whatsapp' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-maroon-700 text-white hover:bg-maroon-800',
  secondary: 'border border-maroon-700 text-maroon-700 hover:bg-maroon-50',
  gold: 'bg-gold-400 text-ink hover:bg-gold-300',
  ghost: 'text-maroon-700 hover:bg-maroon-50',
  whatsapp: 'bg-leaf-700 text-white hover:bg-leaf-800',
  light: 'border border-white/70 text-white hover:bg-white/10',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(base, variants[variant], sizes[size], className)
}

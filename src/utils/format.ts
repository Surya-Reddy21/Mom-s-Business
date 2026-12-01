const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export function formatRupees(amount: number): string {
  return `\u20B9${inr.format(amount)}`
}

export function formatPriceRange(min: number, max: number): string {
  return min === max ? formatRupees(min) : `${formatRupees(min)} \u2013 ${formatRupees(max)}`
}

export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

export function isPast(iso: string | null, now: Date = new Date()): boolean {
  if (!iso) return false
  const time = new Date(iso).getTime()
  return !Number.isNaN(time) && time <= now.getTime()
}

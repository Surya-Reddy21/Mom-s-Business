export type ApiMode = 'mock' | 'real'

/** Empty strings (for example unset CI variables) fall back to the default. */
function toNumber(value: string | undefined, fallback: number): number {
  if (!value?.trim()) return fallback
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback
}

function readConfig() {
  const env = import.meta.env
  const apiMode: ApiMode = env.VITE_API_MODE === 'real' ? 'real' : 'mock'
  return {
    apiMode,
    apiBaseUrl: (env.VITE_API_BASE_URL ?? '').trim().replace(/\/+$/, ''),
    apiTimeoutMs: toNumber(env.VITE_API_TIMEOUT_MS, 10_000) || 10_000,
    mockLatencyMs: toNumber(env.VITE_MOCK_LATENCY_MS, 300),
    whatsappNumber: env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '') || '919999999999',
    storePhone: env.VITE_STORE_PHONE?.trim() || '+91 99999 99999',
    storeAddress: env.VITE_STORE_ADDRESS?.trim() || 'Store address to be added, Your Town, State - 000000',
    storeHours: env.VITE_STORE_HOURS?.trim() || 'Monday to Sunday, 10:00 AM - 9:00 PM',
    mapsUrl: env.VITE_MAPS_URL?.trim() || '',
    // Platform home pages are placeholders until the store's own profile URLs are configured.
    instagramUrl: env.VITE_INSTAGRAM_URL?.trim() || 'https://www.instagram.com/',
    youtubeUrl: env.VITE_YOUTUBE_URL?.trim() || 'https://www.youtube.com/',
    isDev: env.DEV,
  }
}

export const config = readConfig()

export type AppConfig = ReturnType<typeof readConfig>

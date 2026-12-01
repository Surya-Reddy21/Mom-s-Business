/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_MODE?: string
  readonly VITE_API_BASE_URL?: string
  readonly VITE_API_TIMEOUT_MS?: string
  readonly VITE_MOCK_LATENCY_MS?: string
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_STORE_PHONE?: string
  readonly VITE_STORE_ADDRESS?: string
  readonly VITE_STORE_HOURS?: string
  readonly VITE_MAPS_URL?: string
  readonly VITE_INSTAGRAM_URL?: string
  readonly VITE_YOUTUBE_URL?: string
  readonly VITE_SITE_URL?: string
  readonly VITE_BASE_PATH?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

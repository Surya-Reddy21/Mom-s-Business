import type { ProductImage } from '@/types'
import { sceneArt } from '@/utils/art'

/** Replaceable demonstration banner. Swap for a real store photograph when available. */
export const heroImage: ProductImage = {
  url: sceneArt('hero', 1600, 900),
  alt: 'Illustration of colourful draped sarees on a maroon background (demonstration image)',
  width: 1600,
  height: 900,
}

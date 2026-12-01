import type { ProductImage } from '@/types'
import { productArt, sceneArt } from '@/utils/art'
import type { ArtKind, SceneVariant } from '@/utils/art'

export function artImages(kind: ArtKind, colour: string, seed: number, title: string): ProductImage[] {
  return [
    {
      url: productArt(kind, colour, seed),
      alt: `Illustration of ${title} (demonstration image)`,
      width: 600,
      height: 800,
    },
    {
      url: productArt(kind, colour, seed + 17),
      alt: `Alternate view of ${title} (demonstration image)`,
      width: 600,
      height: 800,
    },
  ]
}

export function sceneImage(variant: SceneVariant, alt: string): ProductImage {
  return { url: sceneArt(variant, 800, 600), alt, width: 800, height: 600 }
}

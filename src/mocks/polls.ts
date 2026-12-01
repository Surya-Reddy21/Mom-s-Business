import type { Poll } from '@/types'
import { productArt } from '@/utils/art'

/** Open polls close relative to "now" so the demo never shows an expired poll. */
const inDays = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString()

const image = (kind: Parameters<typeof productArt>[0], colour: string, seed: number, alt: string) => ({
  url: productArt(kind, colour, seed),
  alt: `${alt} (demonstration image)`,
  width: 600,
  height: 800,
})

export const mockPolls: Poll[] = [
  {
    id: 'poll-favourite-saree',
    kind: 'favourite',
    question: 'Which saree should we stock more of?',
    description: 'Pick your favourite. The most-loved designs shape what we bring to the store next.',
    status: 'open',
    closesAt: inDays(30),
    showResults: true,
    options: [
      { id: 'opt-maroon-silk', title: 'Maroon Zari Silk', description: 'Traditional border, rich pallu', image: image('saree', 'Maroon', 101, 'Maroon zari silk saree'), votes: 42 },
      { id: 'opt-peach-organza', title: 'Peach Organza Floral', description: 'Light, sheer and modern', image: image('saree', 'Peach', 102, 'Peach organza saree'), votes: 37 },
      { id: 'opt-royal-blue', title: 'Royal Blue Silk', description: 'Broad gold pallu', image: image('saree', 'Royal Blue', 103, 'Royal blue silk saree'), votes: 51 },
      { id: 'opt-teal-cotton', title: 'Teal Everyday Cotton', description: 'Soft and breathable', image: image('saree', 'Teal', 104, 'Teal cotton saree'), votes: 29 },
    ],
  },
  {
    id: 'poll-faceoff-design',
    kind: 'faceoff',
    question: 'Which design would you love to see in our store?',
    description: 'A friendly face-off between two designs.',
    status: 'open',
    closesAt: inDays(14),
    showResults: true,
    options: [
      { id: 'opt-kanchi-green', title: 'Bottle Green Kanchi-Style Silk', image: image('saree', 'Bottle Green', 111, 'Bottle green silk saree'), votes: 64 },
      { id: 'opt-pastel-organza', title: 'Pastel Pink Organza', image: image('saree', 'Pink', 112, 'Pastel pink organza saree'), votes: 58 },
    ],
  },
  {
    id: 'poll-blouse-colour',
    kind: 'favourite',
    question: 'Last month: which blouse colour won?',
    description: 'This poll has closed. Thank you to everyone who voted.',
    status: 'closed',
    closesAt: '2026-11-15T23:59:00+05:30',
    showResults: true,
    options: [
      { id: 'opt-gold', title: 'Gold', image: image('blouse', 'Gold', 121, 'Gold blouse'), votes: 88 },
      { id: 'opt-maroon', title: 'Maroon', image: image('blouse', 'Maroon', 122, 'Maroon blouse'), votes: 61 },
      { id: 'opt-green', title: 'Bottle Green', image: image('blouse', 'Bottle Green', 123, 'Bottle green blouse'), votes: 34 },
    ],
  },
]

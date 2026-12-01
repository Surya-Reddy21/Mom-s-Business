import type { Category } from '@/types'
import { productArt } from '@/utils/art'

const tile = (kind: Parameters<typeof productArt>[0], colour: string, seed: number, alt: string) => ({
  url: productArt(kind, colour, seed),
  alt: `${alt} (demonstration image)`,
  width: 600,
  height: 800,
})

export const mockCategories: Category[] = [
  {
    id: 'traditional-sarees',
    slug: 'traditional-sarees',
    name: 'Traditional Sarees',
    description: 'Timeless drapes with rich borders and festive character, made for weddings and family occasions.',
    subcategories: ['Silk blend', 'Temple border', 'Bridal'],
    image: tile('saree', 'Maroon', 11, 'Maroon traditional saree'),
  },
  {
    id: 'fancy-sarees',
    slug: 'fancy-sarees',
    name: 'Fancy Sarees',
    description: 'Light, shimmering and modern sarees for parties, receptions and special evenings.',
    subcategories: ['Georgette', 'Organza', 'Satin'],
    image: tile('saree', 'Magenta', 23, 'Magenta fancy saree'),
  },
  {
    id: 'cotton-sarees',
    slug: 'cotton-sarees',
    name: 'Cotton Sarees',
    description: 'Breathable, easy-care cotton sarees for everyday elegance.',
    subcategories: ['Plain', 'Printed', 'Checked'],
    image: tile('saree', 'Teal', 31, 'Teal cotton saree'),
  },
  {
    id: 'silk-sarees',
    slug: 'silk-sarees',
    name: 'Silk Sarees',
    description: 'Lustrous silk sarees with woven motifs and rich pallus.',
    subcategories: ['Pure-look silk', 'Soft silk', 'Kanchi-style'],
    image: tile('saree', 'Royal Blue', 47, 'Royal blue silk saree'),
  },
  {
    id: 'dress-materials',
    slug: 'dress-materials',
    name: 'Dress Materials',
    description: 'Unstitched suit sets in cotton, embroidered and printed fabrics.',
    subcategories: ['Cotton', 'Embroidered', 'Printed'],
    image: tile('fabric', 'Pink', 53, 'Pink dress material'),
  },
  {
    id: 'blouses',
    slug: 'blouses',
    name: 'Blouses & Blouse Materials',
    description: 'Ready-made blouses and blouse pieces to complete every saree.',
    subcategories: ['Blouse material', 'Ready-made', 'Embroidered'],
    image: tile('blouse', 'Gold', 61, 'Gold blouse'),
  },
  {
    id: 'leggings-innerwear',
    slug: 'leggings-innerwear',
    name: 'Leggings & Innerwear',
    description: 'Comfortable everyday essentials in dependable fits and colours.',
    subcategories: ['Leggings', 'Churidar', 'Petticoats'],
    image: tile('leggings', 'Black', 67, 'Black leggings'),
  },
  {
    id: 'kurtis',
    slug: 'kurtis',
    name: 'Kurtis',
    description: 'Kurtis and dress collections from college-ready prints to festive anarkalis.',
    subcategories: ['Straight cut', 'Anarkali', 'Printed'],
    image: tile('kurti', 'Mustard', 73, 'Mustard kurti'),
  },
  {
    id: 'jewellery',
    slug: 'jewellery',
    name: 'Jewellery',
    description: 'Fashion jewellery to pair with every outfit, from temple sets to pearls.',
    subcategories: ['Necklace sets', 'Earrings', 'Chokers'],
    image: tile('necklace', 'Maroon', 79, 'Gold necklace on maroon'),
  },
  {
    id: 'bangles-accessories',
    slug: 'bangles-accessories',
    name: 'Bangles & Accessories',
    description: 'Bangles, bindis, hair accessories and cosmetics for the finishing touch.',
    subcategories: ['Bangles', 'Hair accessories', 'Cosmetics'],
    image: tile('bangles', 'Red', 83, 'Red bangle set'),
  },
]

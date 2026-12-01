import type { Product, ProductStatus } from '@/types'
import type { ArtKind } from '@/utils/art'
import { artImages } from './images'

/** Fixed reference date so sample data is deterministic. */
const REFERENCE = new Date('2026-11-30T09:00:00+05:30').getTime()
const daysAgo = (days: number) => new Date(REFERENCE - days * 86_400_000).toISOString()

interface Row {
  n: number
  code: string
  title: string
  category: string
  sub: string
  colour: string
  min: number
  max: number
  kind: ArtKind
  desc: string
  tags: string[]
  age: number
  isNew?: boolean
  featured?: boolean
  related?: number[]
  status?: ProductStatus
}

const rows: Row[] = [
  { n: 1, code: 'STS-TR-001', title: 'Traditional Silk Saree with Zari Border', category: 'traditional-sarees', sub: 'Silk blend', colour: 'Maroon', min: 2000, max: 3000, kind: 'saree', desc: 'A classic maroon silk-blend saree with a contrasting zari-look border and a rich pallu. Ideal for family functions and festive gatherings.', tags: ['silk', 'zari', 'festive', 'traditional'], age: 3, isNew: true, featured: true, related: [16, 25, 28] },
  { n: 2, code: 'STS-TR-002', title: 'Temple Border Saree', category: 'traditional-sarees', sub: 'Temple border', colour: 'Green', min: 1800, max: 2600, kind: 'saree', desc: 'Emerald green drape finished with a woven temple-style border. Comfortable to wear through long ceremonies.', tags: ['temple border', 'ceremony', 'traditional'], age: 24, related: [18, 25, 29] },
  { n: 3, code: 'STS-TR-003', title: 'Bridal Red Saree with Gold Pallu', category: 'traditional-sarees', sub: 'Bridal', colour: 'Red', min: 4500, max: 7000, kind: 'saree', desc: 'A statement red saree with a heavily worked gold pallu, chosen for brides and wedding-day family members.', tags: ['bridal', 'wedding', 'red', 'gold'], age: 40, featured: true, related: [17, 25, 28] },
  { n: 4, code: 'STS-FN-001', title: 'Georgette Party-Wear Saree with Sequin Work', category: 'fancy-sarees', sub: 'Georgette', colour: 'Magenta', min: 1500, max: 2400, kind: 'saree', desc: 'Lightweight georgette in magenta with subtle sequin detailing that catches the light at evening events.', tags: ['party wear', 'sequin', 'georgette'], age: 5, isNew: true, related: [17, 26, 28] },
  { n: 5, code: 'STS-FN-002', title: 'Organza Floral Saree', category: 'fancy-sarees', sub: 'Organza', colour: 'Peach', min: 1800, max: 2800, kind: 'saree', desc: 'Sheer peach organza with a floral scatter and delicate border. Pairs well with a contrast blouse.', tags: ['organza', 'floral', 'pastel'], age: 7, isNew: true, featured: true, related: [16, 27, 28] },
  { n: 6, code: 'STS-FN-003', title: 'Satin Ombre Evening Saree', category: 'fancy-sarees', sub: 'Satin', colour: 'Purple', min: 1400, max: 2200, kind: 'saree', desc: 'A smooth satin finish in a deep purple ombre, made for receptions and celebrations.', tags: ['satin', 'ombre', 'reception'], age: 31, related: [17, 27] },
  { n: 7, code: 'STS-CT-001', title: 'Everyday Soft Cotton Saree', category: 'cotton-sarees', sub: 'Plain', colour: 'Teal', min: 600, max: 1000, kind: 'saree', desc: 'Breathable teal cotton with a simple woven border. Easy to drape and easy to care for.', tags: ['cotton', 'everyday', 'office'], age: 45, featured: true, related: [18, 29] },
  { n: 8, code: 'STS-CT-002', title: 'Printed Soft-Cotton Saree', category: 'cotton-sarees', sub: 'Printed', colour: 'Yellow', min: 700, max: 1100, kind: 'saree', desc: 'Cheerful yellow cotton with a small-motif print for daytime occasions.', tags: ['cotton', 'printed', 'summer'], age: 6, isNew: true, related: [18, 29] },
  { n: 9, code: 'STS-CT-003', title: 'Checked Cotton Saree with Contrast Border', category: 'cotton-sarees', sub: 'Checked', colour: 'Blue', min: 500, max: 900, kind: 'saree', desc: 'A crisp blue check cotton with a contrasting border, a reliable everyday choice.', tags: ['cotton', 'checks', 'everyday'], age: 52, related: [29] },
  { n: 10, code: 'STS-SK-001', title: 'Rich Pallu Silk Saree', category: 'silk-sarees', sub: 'Pure-look silk', colour: 'Royal Blue', min: 3500, max: 5500, kind: 'saree', desc: 'Royal blue silk-look saree with a broad gold pallu and woven body motifs.', tags: ['silk', 'pallu', 'wedding', 'festive'], age: 4, isNew: true, featured: true, related: [16, 25, 28] },
  { n: 11, code: 'STS-SK-002', title: 'Soft Silk Saree with Woven Motifs', category: 'silk-sarees', sub: 'Soft silk', colour: 'Mustard', min: 2500, max: 3800, kind: 'saree', desc: 'Mustard soft silk with woven motifs across the body and a maroon border.', tags: ['soft silk', 'motifs', 'festive'], age: 9, isNew: true, related: [16, 25] },
  { n: 12, code: 'STS-SK-003', title: 'Kanchi-Style Silk Saree', category: 'silk-sarees', sub: 'Kanchi-style', colour: 'Bottle Green', min: 4000, max: 6500, kind: 'saree', desc: 'Deep bottle green with a rich gold border in a Kanchi-inspired style.', tags: ['kanchi-style', 'silk', 'wedding'], age: 60, featured: true, related: [18, 25, 28] },
  { n: 13, code: 'STS-DM-001', title: 'Cotton Dress Material 3-Piece Set', category: 'dress-materials', sub: 'Cotton', colour: 'Pink', min: 700, max: 1200, kind: 'fabric', desc: 'Unstitched pink cotton set with top, bottom and dupatta pieces.', tags: ['cotton', 'unstitched', 'suit'], age: 36, related: [20, 30] },
  { n: 14, code: 'STS-DM-002', title: 'Embroidered Chudidar Material', category: 'dress-materials', sub: 'Embroidered', colour: 'Navy', min: 1200, max: 1900, kind: 'fabric', desc: 'Navy chudidar material with neckline and sleeve embroidery.', tags: ['embroidered', 'chudidar'], age: 8, isNew: true, related: [20, 26] },
  { n: 15, code: 'STS-DM-003', title: 'Printed Salwar Suit Material', category: 'dress-materials', sub: 'Printed', colour: 'Orange', min: 800, max: 1300, kind: 'fabric', desc: 'Vibrant orange printed set for casual and festive days.', tags: ['printed', 'salwar'], age: 48, related: [20, 29] },
  { n: 16, code: 'STS-BL-001', title: 'Contrast Silk Blouse Material', category: 'blouses', sub: 'Blouse material', colour: 'Gold', min: 400, max: 800, kind: 'blouse', desc: 'A gold silk blouse piece that complements maroon, green and blue sarees.', tags: ['blouse piece', 'silk', 'contrast'], age: 20, featured: true, related: [1, 10] },
  { n: 17, code: 'STS-BL-002', title: 'Ready-Made Designer Blouse', category: 'blouses', sub: 'Ready-made', colour: 'Maroon', min: 900, max: 1600, kind: 'blouse', desc: 'A ready-to-wear maroon blouse with a gold-trimmed neckline and sleeves.', tags: ['ready-made', 'designer', 'blouse'], age: 10, isNew: true, related: [3, 4] },
  { n: 18, code: 'STS-BL-003', title: 'Embroidered Blouse Piece', category: 'blouses', sub: 'Embroidered', colour: 'Green', min: 500, max: 900, kind: 'blouse', desc: 'Green blouse piece with fine embroidery along the border.', tags: ['embroidered', 'blouse piece'], age: 33, related: [2, 7] },
  { n: 19, code: 'STS-LG-001', title: 'Ankle-Length Cotton Leggings', category: 'leggings-innerwear', sub: 'Leggings', colour: 'Black', min: 250, max: 400, kind: 'leggings', desc: 'Stretchable ankle-length cotton leggings for daily wear.', tags: ['leggings', 'cotton', 'everyday'], age: 70 },
  { n: 20, code: 'STS-LG-002', title: 'Churidar Leggings in Assorted Colours', category: 'leggings-innerwear', sub: 'Churidar', colour: 'Multicolour', min: 300, max: 500, kind: 'leggings', desc: 'Churidar-style leggings that pair well with kurtis and dress materials.', tags: ['churidar', 'assorted'], age: 65, related: [22, 24] },
  { n: 21, code: 'STS-LG-003', title: 'Saree Petticoat', category: 'leggings-innerwear', sub: 'Petticoats', colour: 'Peach', min: 250, max: 450, kind: 'leggings', desc: 'A comfortable cotton petticoat with a secure drawstring waist.', tags: ['petticoat', 'inskirt', 'cotton'], age: 75 },
  { n: 22, code: 'STS-KU-001', title: 'Straight-Cut Cotton Kurti', category: 'kurtis', sub: 'Straight cut', colour: 'Mustard', min: 600, max: 1000, kind: 'kurti', desc: 'A mustard straight-cut cotton kurti with a contrast placket.', tags: ['kurti', 'cotton', 'everyday'], age: 28, featured: true, related: [20, 30] },
  { n: 23, code: 'STS-KU-002', title: 'Anarkali Festive Kurti', category: 'kurtis', sub: 'Anarkali', colour: 'Magenta', min: 1300, max: 2200, kind: 'kurti', desc: 'A flared magenta anarkali with golden detailing for festive days.', tags: ['anarkali', 'festive', 'kurti'], age: 2, isNew: true, featured: true, related: [26, 28, 30] },
  { n: 24, code: 'STS-KU-003', title: 'College-Wear Printed Kurti', category: 'kurtis', sub: 'Printed', colour: 'Teal', min: 500, max: 850, kind: 'kurti', desc: 'A teal printed kurti that is easy to style for classes and outings.', tags: ['college', 'printed', 'casual'], age: 18, related: [20, 29] },
  { n: 25, code: 'STS-JW-001', title: 'Temple-Style Necklace Set', category: 'jewellery', sub: 'Necklace sets', colour: 'Gold', min: 800, max: 1500, kind: 'necklace', desc: 'Gold-tone layered necklace with matching earrings in a temple style.', tags: ['necklace', 'temple', 'wedding', 'festive'], age: 12, featured: true, related: [1, 3, 10] },
  { n: 26, code: 'STS-JW-002', title: 'Oxidised Jhumka Earrings', category: 'jewellery', sub: 'Earrings', colour: 'Silver', min: 200, max: 400, kind: 'necklace', desc: 'Oxidised silver-tone jhumkas that lift kurtis and sarees alike.', tags: ['earrings', 'jhumka', 'oxidised'], age: 22, related: [23, 24] },
  { n: 27, code: 'STS-JW-003', title: 'Pearl Choker Set', category: 'jewellery', sub: 'Chokers', colour: 'Ivory', min: 600, max: 1100, kind: 'necklace', desc: 'An elegant ivory pearl choker with matching earrings.', tags: ['choker', 'pearl', 'party'], age: 1, isNew: true, related: [5, 6] },
  { n: 28, code: 'STS-BG-001', title: 'Silk Thread Bangle Set', category: 'bangles-accessories', sub: 'Bangles', colour: 'Red', min: 250, max: 500, kind: 'bangles', desc: 'Red silk-thread bangles with gold accents, sold as a set.', tags: ['bangles', 'silk thread', 'festive'], age: 5, isNew: true, related: [1, 3] },
  { n: 29, code: 'STS-BG-002', title: 'Glass Bangles (Dozen)', category: 'bangles-accessories', sub: 'Bangles', colour: 'Green', min: 150, max: 300, kind: 'bangles', desc: 'Classic green glass bangles in assorted sizes.', tags: ['bangles', 'glass', 'everyday'], age: 50 },
  { n: 30, code: 'STS-BG-003', title: 'Bindi and Hair Accessories Combo', category: 'bangles-accessories', sub: 'Hair accessories', colour: 'Maroon', min: 100, max: 250, kind: 'bindi', desc: 'A combo of decorative bindis and hair clips.', tags: ['bindi', 'hair clips', 'accessories'], age: 15 },
  { n: 31, code: 'STS-BG-004', title: 'Lip Colour and Kajal Essentials', category: 'bangles-accessories', sub: 'Cosmetics', colour: 'Red', min: 120, max: 350, kind: 'bindi', desc: 'Everyday cosmetics essentials in popular shades.', tags: ['cosmetics', 'lipstick', 'kajal'], age: 14 },
  { n: 32, code: 'STS-DR-001', title: 'Draft Saree Awaiting Review', category: 'fancy-sarees', sub: 'Georgette', colour: 'Orange', min: 1000, max: 1500, kind: 'saree', desc: 'This draft must never appear on the public site.', tags: ['draft'], age: 0, status: 'pending_review' },
]

export const mockProducts: Product[] = rows.map((row) => {
  const status = row.status ?? 'published'
  return {
    id: `p-${String(row.n).padStart(3, '0')}`,
    productCode: row.code,
    title: row.title,
    description: row.desc,
    category: row.category,
    subcategory: row.sub,
    images: artImages(row.kind, row.colour, row.n * 7 + 3, row.title),
    approximatePriceMin: row.min,
    approximatePriceMax: row.max,
    tags: row.tags,
    colour: row.colour,
    isNewArrival: Boolean(row.isNew),
    isFeatured: Boolean(row.featured),
    relatedProductIds: (row.related ?? []).map((n) => `p-${String(n).padStart(3, '0')}`),
    status,
    createdAt: daysAgo(row.age + 1),
    publishedAt: status === 'published' ? daysAgo(row.age) : null,
  }
})

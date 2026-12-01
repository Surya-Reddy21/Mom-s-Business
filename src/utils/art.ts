/**
 * Generates clearly replaceable demonstration artwork (SVG) so the storefront looks complete
 * before real store photographs exist. Replace by supplying real image URLs from the API.
 */

export type ArtKind = 'saree' | 'fabric' | 'kurti' | 'blouse' | 'leggings' | 'necklace' | 'bangles' | 'bindi'

export interface Palette {
  main: string
  light: string
  accent: string
}

const GOLD = '#e0b44c'

export const PALETTES: Record<string, Palette> = {
  Maroon: { main: '#7a1f3d', light: '#f3dde3', accent: '#e0b44c' },
  Red: { main: '#b3202f', light: '#f7dcd9', accent: '#e8c55a' },
  Pink: { main: '#d9608a', light: '#fae3ec', accent: '#f4d27a' },
  Magenta: { main: '#a5246f', light: '#f4dcea', accent: '#f0c75e' },
  Peach: { main: '#f0a58a', light: '#fdeee6', accent: '#b0463c' },
  Orange: { main: '#e07a2f', light: '#fbe8d5', accent: '#6b2a1a' },
  Mustard: { main: '#d1a021', light: '#f8efcf', accent: '#7a1f3d' },
  Yellow: { main: '#ecc94b', light: '#fbf3cf', accent: '#a5461f' },
  Green: { main: '#2f7d4f', light: '#dcefe2', accent: '#e8c55a' },
  'Bottle Green': { main: '#0f4d3a', light: '#d6e8e0', accent: '#e0b44c' },
  Teal: { main: '#16787a', light: '#d8eeee', accent: '#f0cf7a' },
  Blue: { main: '#3b6fb6', light: '#dfe9f6', accent: '#f4d27a' },
  'Royal Blue': { main: '#1f3f8f', light: '#dce3f5', accent: '#e0b44c' },
  Navy: { main: '#1d2b53', light: '#dde1ee', accent: '#e8c55a' },
  Purple: { main: '#6b3a8f', light: '#e9dff2', accent: '#efc86c' },
  Black: { main: '#25201f', light: '#e6e1de', accent: '#e0b44c' },
  Ivory: { main: '#efe6d2', light: '#faf6ec', accent: '#a2741a' },
  Grey: { main: '#7d7f86', light: '#ecedef', accent: '#2b2d33' },
  Silver: { main: '#b9bcc4', light: '#f1f2f5', accent: '#4b4f5a' },
  Gold: { main: '#c9972b', light: '#f8edcf', accent: '#7a1f3d' },
  Multicolour: { main: '#c0392b', light: '#fbeee0', accent: '#1f7a8c' },
}

export function paletteFor(name: string): Palette {
  return PALETTES[name] ?? PALETTES.Maroon
}

function random(seed: number): () => number {
  let state = (seed >>> 0) || 1
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

const frame = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`

export function toDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

const glow = `<defs><radialGradient id="g" cx=".5" cy=".38" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="600" height="800" fill="url(#g)"/>`

function sareeArt(p: Palette, r: () => number): string {
  const pattern = Math.floor(r() * 3)
  const folds = Array.from({ length: 5 }, (_, i) => {
    const x = 60 + i * 95 + r() * 20
    return `<polygon points="${x},50 ${x + 38},50 ${x + 110},750 ${x + 62},750" fill="#fff" opacity=".07"/>`
  }).join('')
  let motifs = ''
  if (pattern === 0) {
    for (let y = 110; y < 640; y += 86)
      for (let x = 100 + (y % 172 === 0 ? 0 : 40); x < 380; x += 80)
        motifs += `<path d="M${x} ${y - 15}L${x + 11} ${y}L${x} ${y + 15}L${x - 11} ${y}Z" fill="${p.accent}" opacity=".9"/>`
  } else if (pattern === 1) {
    for (let y = 90; y < 640; y += 38) motifs += `<rect x="60" y="${y}" width="330" height="${y % 76 === 0 ? 7 : 3}" fill="${p.accent}" opacity=".75"/>`
  } else {
    for (let y = 80; y < 640; y += 70) motifs += `<rect x="60" y="${y}" width="330" height="3" fill="${p.accent}" opacity=".7"/>`
    for (let x = 90; x < 390; x += 70) motifs += `<rect x="${x}" y="50" width="3" height="590" fill="${p.accent}" opacity=".7"/>`
  }
  let pallu = ''
  for (let y = 100; y < 650; y += 74)
    pallu += `<circle cx="465" cy="${y}" r="22" fill="none" stroke="${GOLD}" stroke-width="3"/><circle cx="465" cy="${y}" r="8" fill="${GOLD}"/>`
  return `<clipPath id="c"><rect x="60" y="50" width="480" height="700" rx="14"/></clipPath>
<rect x="66" y="58" width="480" height="700" rx="14" fill="#000" opacity=".12"/>
<rect x="60" y="50" width="480" height="700" rx="14" fill="${p.main}"/>
<g clip-path="url(#c)">${folds}${motifs}
<rect x="390" y="50" width="150" height="700" fill="${p.accent}" opacity=".22"/><rect x="390" y="50" width="6" height="700" fill="${GOLD}"/>${pallu}
<rect x="60" y="650" width="480" height="100" fill="${p.accent}"/><rect x="60" y="664" width="480" height="6" fill="#f6dd91"/><rect x="60" y="728" width="480" height="6" fill="#f6dd91"/>
</g>`
}

function fabricArt(p: Palette, r: () => number): string {
  const rotation = Math.floor(r() * 40)
  const petals = [0, 72, 144, 216, 288]
    .map((angle) => `<ellipse cx="60" cy="38" rx="11" ry="17" fill="${p.light}" transform="rotate(${angle} 60 60)"/>`)
    .join('')
  return `<defs><pattern id="f" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(${rotation})">
<rect width="120" height="120" fill="${p.main}"/>${petals}<circle cx="60" cy="60" r="9" fill="${p.accent}"/>
<circle cx="0" cy="0" r="6" fill="${p.accent}" opacity=".8"/><circle cx="120" cy="0" r="6" fill="${p.accent}" opacity=".8"/><circle cx="0" cy="120" r="6" fill="${p.accent}" opacity=".8"/><circle cx="120" cy="120" r="6" fill="${p.accent}" opacity=".8"/>
</pattern></defs>
<rect x="50" y="60" width="500" height="680" rx="10" fill="url(#f)"/>
<polygon points="550,620 550,740 430,740" fill="${p.light}"/><polygon points="550,620 430,740 470,640" fill="#000" opacity=".12"/>`
}

function kurtiArt(p: Palette): string {
  return `<path d="M215 70Q300 130 385 70L470 150L525 335L445 355L435 305L455 745H145L165 305L155 355L75 335L130 150Z" fill="${p.main}"/>
<path d="M242 72Q300 150 358 72" fill="${p.light}" stroke="${p.accent}" stroke-width="6"/>
<rect x="296" y="130" width="8" height="615" fill="${p.accent}"/>
<path d="M150 690H450L455 745H145Z" fill="${p.accent}"/><path d="M162 330L84 342L76 336L156 314Z" fill="${p.accent}"/><path d="M438 330L516 342L524 336L444 314Z" fill="${p.accent}"/>
${[170, 230, 290].map((y) => `<circle cx="300" cy="${y}" r="7" fill="${p.light}"/>`).join('')}
${[230, 370].map((x) => `<circle cx="${x}" cy="250" r="22" fill="none" stroke="${p.accent}" stroke-width="4"/>`).join('')}`
}

function blouseArt(p: Palette): string {
  return `<path d="M200 150Q300 250 400 150L505 225L475 335L420 312L412 480Q300 515 188 480L180 312L125 335L95 225Z" fill="${p.main}"/>
<path d="M200 150Q300 250 400 150" fill="none" stroke="${p.accent}" stroke-width="10"/>
<path d="M188 466Q300 501 412 466L412 480Q300 515 188 480Z" fill="${p.accent}"/>
<path d="M128 330L98 230L110 224L142 322Z" fill="${p.accent}"/><path d="M472 330L502 230L490 224L458 322Z" fill="${p.accent}"/>
${[250, 300, 350].map((x) => `<circle cx="${x}" cy="360" r="14" fill="none" stroke="${GOLD}" stroke-width="4"/>`).join('')}`
}

function leggingsArt(p: Palette): string {
  return `<path d="M180 80H420L450 750H325L300 320L275 750H150Z" fill="${p.main}"/>
<rect x="180" y="80" width="240" height="50" rx="8" fill="${p.accent}"/>
<path d="M300 130L300 320" stroke="#000" stroke-opacity=".18" stroke-width="3"/>
<path d="M200 150L170 750" stroke="#fff" stroke-opacity=".12" stroke-width="10"/><path d="M400 150L430 750" stroke="#fff" stroke-opacity=".12" stroke-width="10"/>`
}

function necklaceArt(p: Palette): string {
  const row = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, count: number, size: number, colour: string) =>
    Array.from({ length: count + 1 }, (_, i) => {
      const t = i / count
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t ** 2 * y1
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size}" fill="${colour}"/>`
    }).join('')
  return `<rect width="600" height="800" fill="#33182a"/><circle cx="300" cy="330" r="260" fill="${p.main}" opacity=".16"/>
${row(130, 150, 300, 480, 470, 150, 26, 8, GOLD)}${row(170, 130, 300, 640, 430, 130, 22, 6, p.accent)}
<path d="M300 520L338 580L300 650L262 580Z" fill="${GOLD}"/><circle cx="300" cy="582" r="22" fill="${p.light}"/><circle cx="300" cy="582" r="10" fill="${p.accent}"/>`
}

function bangleSet(cx: number, cy: number, p: Palette): string {
  const colours = [p.main, GOLD, p.accent, GOLD, p.main, p.accent]
  return colours
    .map((colour, i) => `<circle cx="${cx}" cy="${cy}" r="${135 - i * 13}" fill="none" stroke="${colour}" stroke-width="11"/>`)
    .join('')
}

function banglesArt(p: Palette): string {
  const beads = Array.from({ length: 18 }, (_, i) => {
    const angle = (i / 18) * Math.PI * 2
    return `<circle cx="${(230 + Math.cos(angle) * 150).toFixed(1)}" cy="${(310 + Math.sin(angle) * 150).toFixed(1)}" r="4" fill="${GOLD}"/>`
  }).join('')
  return `${bangleSet(230, 310, p)}${beads}${bangleSet(375, 500, p)}`
}

function bindiArt(p: Palette, r: () => number): string {
  let out = ''
  for (let row = 0; row < 5; row++)
    for (let col = 0; col < 4; col++) {
      const cx = 105 + col * 130
      const cy = 130 + row * 135
      const size = 22 + Math.floor(r() * 14)
      out += `<circle cx="${cx}" cy="${cy}" r="${size}" fill="${(row + col) % 2 ? p.main : p.accent}"/><circle cx="${cx}" cy="${cy}" r="${size - 9}" fill="none" stroke="${GOLD}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="4" fill="${GOLD}"/>`
    }
  return out
}

/** Product artwork, 3:4 portrait (600 x 800). */
export function productArt(kind: ArtKind, colour: string, seed: number): string {
  const p = paletteFor(colour)
  const r = random(seed)
  const backdrop = `<rect width="600" height="800" fill="${p.light}"/>${glow}`
  let art: string
  switch (kind) {
    case 'saree':
      art = sareeArt(p, r)
      break
    case 'fabric':
      art = fabricArt(p, r)
      break
    case 'kurti':
      art = kurtiArt(p)
      break
    case 'blouse':
      art = blouseArt(p)
      break
    case 'leggings':
      art = leggingsArt(p)
      break
    case 'necklace':
      art = necklaceArt(p)
      break
    case 'bangles':
      art = banglesArt(p)
      break
    default:
      art = bindiArt(p, r)
  }
  return toDataUri(frame(600, 800, backdrop + art))
}

export type SceneVariant =
  | 'hero'
  | 'wedding'
  | 'festival'
  | 'family'
  | 'everyday'
  | 'college'
  | 'trending'
  | 'favourites'
  | 'featured'
  | 'inspiration'

const SCENES: Record<SceneVariant, { from: string; to: string; panels: [string, string, string] }> = {
  hero: { from: '#44101f', to: '#7a1f3d', panels: ['#e0b44c', '#1f3f8f', '#2f7d4f'] },
  wedding: { from: '#7a1f3d', to: '#b3202f', panels: ['#e0b44c', '#f3dde3', '#44101f'] },
  festival: { from: '#a5461f', to: '#e07a2f', panels: ['#7a1f3d', '#e0b44c', '#0f4d3a'] },
  family: { from: '#0f4d3a', to: '#2f7d4f', panels: ['#e0b44c', '#d9608a', '#f8efcf'] },
  everyday: { from: '#16787a', to: '#3b6fb6', panels: ['#fbf3cf', '#f0a58a', '#ffffff'] },
  college: { from: '#6b3a8f', to: '#d9608a', panels: ['#fbe8d5', '#16787a', '#f4d27a'] },
  trending: { from: '#44101f', to: '#a5246f', panels: ['#e0b44c', '#f0a58a', '#1f3f8f'] },
  favourites: { from: '#1d2b53', to: '#6b3a8f', panels: ['#e0b44c', '#d9608a', '#f8efcf'] },
  featured: { from: '#7a1f3d', to: '#6b3a8f', panels: ['#e0b44c', '#2f7d4f', '#fbe8d5'] },
  inspiration: { from: '#5f1730', to: '#16787a', panels: ['#f4d27a', '#f0a58a', '#ffffff'] },
}

/** Landscape scene artwork for banners and collection tiles. */
export function sceneArt(variant: SceneVariant, width = 800, height = 600): string {
  const scene = SCENES[variant]
  const wide = width / height > 1.5
  const unit = height
  const panelW = unit * 0.34
  const panelH = unit * 0.92
  const originX = wide ? width * 0.55 : width * 0.5 - panelW * 1.3
  const panels = scene.panels
    .map((colour, i) => {
      const x = originX + i * panelW * 0.78
      const y = height * 0.04 + (i === 1 ? 0 : unit * 0.06)
      const rotate = (i - 1) * 7
      return `<g transform="rotate(${rotate} ${x + panelW / 2} ${y + panelH / 2})">
<rect x="${x}" y="${y}" width="${panelW}" height="${panelH}" rx="${unit * 0.02}" fill="${colour}"/>
<rect x="${x}" y="${y + panelH * 0.82}" width="${panelW}" height="${panelH * 0.18}" fill="${GOLD}" opacity=".95"/>
<rect x="${x}" y="${y + panelH * 0.84}" width="${panelW}" height="${unit * 0.008}" fill="#fff" opacity=".6"/>
${Array.from({ length: 5 }, (_, k) => `<circle cx="${x + panelW / 2}" cy="${y + panelH * (0.1 + k * 0.15)}" r="${unit * 0.025}" fill="${GOLD}" opacity=".85"/>`).join('')}
</g>`
    })
    .join('')
  const rings = [0.5, 0.38, 0.26]
    .map(
      (radius) =>
        `<circle cx="${width * (wide ? 0.72 : 0.5)}" cy="${height * 0.5}" r="${unit * radius}" fill="none" stroke="${GOLD}" stroke-opacity=".35" stroke-width="2"/>`,
    )
    .join('')
  return toDataUri(
    frame(
      width,
      height,
      `<defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${scene.from}"/><stop offset="1" stop-color="${scene.to}"/></linearGradient></defs>
<rect width="${width}" height="${height}" fill="url(#s)"/>${rings}${panels}`,
    ),
  )
}

/**
 * Token reverse-mapping tables for Spec Inspector
 * Maps computed CSS pixel values back to foundation token names
 * Single source of truth — values from index.css
 *
 * DEV-ONLY: tree-shaken in production build
 */

// ============================================================
// SPACING TOKENS (14 tokens)
// ============================================================

export const SPACING_MAP: Record<number, string> = {
  0: "none",
  1: "px",
  2: "4xs",
  4: "3xs",
  6: "2xs",
  8: "xs",
  12: "sm",
  16: "md",
  20: "lg",
  24: "xl",
  32: "2xl",
  40: "3xl",
  48: "4xl",
  56: "5xl",
  64: "6xl",
}

// Sorted pixel values for nearest-match fallback
const SPACING_PX = Object.keys(SPACING_MAP).map(Number).sort((a, b) => a - b)

export function findSpacingToken(px: number): { token: string; px: number } | null {
  const rounded = Math.round(px)
  if (SPACING_MAP[rounded] !== undefined) return { token: SPACING_MAP[rounded], px: rounded }
  // Find nearest match (within 1px tolerance)
  for (const v of SPACING_PX) {
    if (Math.abs(v - px) <= 1) return { token: SPACING_MAP[v], px: v }
  }
  return null
}

// ============================================================
// RADIUS TOKENS (10 tokens)
// ============================================================

export const RADIUS_MAP: Record<number, string> = {
  0: "none",
  2: "xs",
  4: "sm",
  6: "md",
  8: "lg",
  10: "10",
  12: "xl",
  16: "2xl",
  24: "3xl",
  9999: "full",
}

const RADIUS_PX = Object.keys(RADIUS_MAP).map(Number).sort((a, b) => a - b)

export function findRadiusToken(px: number): { token: string; px: number } | null {
  const rounded = Math.round(px)
  if (RADIUS_MAP[rounded] !== undefined) return { token: RADIUS_MAP[rounded], px: rounded }
  // Full radius detection (large values like 999, 9999)
  if (rounded >= 100) return { token: "full", px: 9999 }
  // Nearest match within 1px
  for (const v of RADIUS_PX) {
    if (Math.abs(v - px) <= 1) return { token: RADIUS_MAP[v], px: v }
  }
  return null
}

// ============================================================
// TYPOGRAPHY STYLES (28 sp-* utilities)
// ============================================================

interface TypoStyleDef {
  cssClass: string       // CSS utility class: "sp-body-medium"
  figmaStyle: string     // Figma text style: "SP/Body Medium"
  familyKey: "heading" | "body" | "mono"
  fontSize: number
  fontWeight: number
  lineHeight: number
}

// Complete sp-* typography table from index.css @utility definitions
export const TYPO_STYLES: TypoStyleDef[] = [
  // Headings (Plus Jakarta Sans)
  { cssClass: "sp-h1", figmaStyle: "SP/H1", familyKey: "heading", fontSize: 36, fontWeight: 800, lineHeight: 40 },
  { cssClass: "sp-h2", figmaStyle: "SP/H2", familyKey: "heading", fontSize: 24, fontWeight: 700, lineHeight: 32 },
  { cssClass: "sp-h3", figmaStyle: "SP/H3", familyKey: "heading", fontSize: 20, fontWeight: 700, lineHeight: 28 },
  { cssClass: "sp-h4", figmaStyle: "SP/H4", familyKey: "heading", fontSize: 16, fontWeight: 600, lineHeight: 24 },
  { cssClass: "sp-h5", figmaStyle: "SP/H5", familyKey: "heading", fontSize: 14, fontWeight: 600, lineHeight: 20 },
  // Body (Inter)
  { cssClass: "sp-body-lg", figmaStyle: "SP/Body LG", familyKey: "body", fontSize: 16, fontWeight: 400, lineHeight: 24 },
  { cssClass: "sp-body", figmaStyle: "SP/Body", familyKey: "body", fontSize: 14, fontWeight: 400, lineHeight: 20 },
  { cssClass: "sp-body-medium", figmaStyle: "SP/Body Medium", familyKey: "body", fontSize: 14, fontWeight: 500, lineHeight: 20 },
  { cssClass: "sp-body-semibold", figmaStyle: "SP/Body Semibold", familyKey: "body", fontSize: 14, fontWeight: 600, lineHeight: 20 },
  { cssClass: "sp-body-sm", figmaStyle: "SP/Body SM", familyKey: "body", fontSize: 13, fontWeight: 400, lineHeight: 20 },
  // Labels (Inter)
  { cssClass: "sp-label", figmaStyle: "SP/Label", familyKey: "body", fontSize: 12, fontWeight: 500, lineHeight: 16 },
  { cssClass: "sp-label-uppercase", figmaStyle: "SP/Label Uppercase", familyKey: "body", fontSize: 11, fontWeight: 600, lineHeight: 16 },
  { cssClass: "sp-caption", figmaStyle: "SP/Caption", familyKey: "body", fontSize: 12, fontWeight: 400, lineHeight: 16 },
  { cssClass: "sp-overline", figmaStyle: "SP/Overline", familyKey: "body", fontSize: 10, fontWeight: 600, lineHeight: 12 },
  { cssClass: "sp-mini", figmaStyle: "SP/Mini", familyKey: "body", fontSize: 11, fontWeight: 500, lineHeight: 16 },
  { cssClass: "sp-detail", figmaStyle: "SP/Detail", familyKey: "body", fontSize: 10, fontWeight: 400, lineHeight: 14 },
  { cssClass: "sp-micro", figmaStyle: "SP/Micro", familyKey: "body", fontSize: 9, fontWeight: 400, lineHeight: 12 },
  // KPI / Data (JetBrains Mono)
  { cssClass: "sp-kpi-hero", figmaStyle: "SP/KPI Hero", familyKey: "mono", fontSize: 48, fontWeight: 600, lineHeight: 48 },
  { cssClass: "sp-kpi-lg", figmaStyle: "SP/KPI LG", familyKey: "mono", fontSize: 32, fontWeight: 600, lineHeight: 36 },
  { cssClass: "sp-kpi-md", figmaStyle: "SP/KPI MD", familyKey: "mono", fontSize: 24, fontWeight: 500, lineHeight: 28 },
  { cssClass: "sp-kpi-sm", figmaStyle: "SP/KPI SM", familyKey: "mono", fontSize: 20, fontWeight: 500, lineHeight: 24 },
  { cssClass: "sp-data", figmaStyle: "SP/Data", familyKey: "mono", fontSize: 14, fontWeight: 400, lineHeight: 20 },
  { cssClass: "sp-data-sm", figmaStyle: "SP/Data SM", familyKey: "mono", fontSize: 12, fontWeight: 400, lineHeight: 16 },
  { cssClass: "sp-data-xs", figmaStyle: "SP/Data XS", familyKey: "mono", fontSize: 10, fontWeight: 400, lineHeight: 14 },
  { cssClass: "sp-order-id", figmaStyle: "SP/Order ID", familyKey: "mono", fontSize: 13, fontWeight: 500, lineHeight: 20 },
  { cssClass: "sp-code", figmaStyle: "SP/Code", familyKey: "mono", fontSize: 13, fontWeight: 400, lineHeight: 20 },
]

// Font family detection keywords
const FAMILY_KEYWORDS: Record<string, TypoStyleDef["familyKey"]> = {
  "Plus Jakarta Sans": "heading",
  "Jakarta": "heading",
  "Inter": "body",
  "JetBrains Mono": "mono",
  "JetBrains": "mono",
}

function detectFamilyKey(fontFamily: string): TypoStyleDef["familyKey"] | null {
  const lower = fontFamily.toLowerCase()
  for (const [kw, key] of Object.entries(FAMILY_KEYWORDS)) {
    if (lower.includes(kw.toLowerCase())) return key
  }
  return null
}

/** Legacy typo-* class prefix → sp-* mapping */
const LEGACY_TYPO_MAP: Record<string, string> = {
  "typo-paragraph-sm": "sp-body",
  "typo-paragraph-sm-bold": "sp-body-semibold",
  "typo-paragraph-md": "sp-body-lg",
  "typo-label-sm": "sp-label",
  "typo-label-sm-uppercase": "sp-label-uppercase",
  "typo-heading-lg": "sp-h2",
  "typo-heading-md": "sp-h3",
  "typo-heading-sm": "sp-h4",
  "typo-code-sm": "sp-code",
  "typo-data-sm": "sp-data-sm",
  "typo-caption": "sp-caption",
}

export function findTypoStyle(
  fontFamily: string,
  fontSize: number,
  fontWeight: number,
  lineHeight: number,
): TypoStyleDef | null {
  const familyKey = detectFamilyKey(fontFamily)
  if (!familyKey) return null

  const size = Math.round(fontSize)
  const weight = Math.round(fontWeight / 100) * 100 // Normalize to hundreds
  const lh = Math.round(lineHeight)

  // Exact match first
  for (const style of TYPO_STYLES) {
    if (style.familyKey === familyKey && style.fontSize === size && style.fontWeight === weight && style.lineHeight === lh) {
      return style
    }
  }

  // Fuzzy match (ignore line-height, match family+size+weight)
  for (const style of TYPO_STYLES) {
    if (style.familyKey === familyKey && style.fontSize === size && style.fontWeight === weight) {
      return style
    }
  }

  return null
}

/** Find text style from legacy typo-* class name */
export function findTypoStyleByLegacyClass(cssClass: string): string | null {
  const mapped = LEGACY_TYPO_MAP[cssClass]
  if (!mapped) return null
  // Find the Figma style name for the mapped sp-* class
  const style = TYPO_STYLES.find(s => s.cssClass === mapped)
  return style ? style.figmaStyle : null
}

/** Find text style from computed CSS properties (fallback when no sp or typo class) */
export function findTypoStyleByComputed(el: HTMLElement): TypoStyleDef | null {
  const cs = getComputedStyle(el)
  const fontSize = parseFloat(cs.fontSize)
  const fontWeight = parseInt(cs.fontWeight) || 400
  const lineHeight = cs.lineHeight === "normal" ? fontSize * 1.2 : parseFloat(cs.lineHeight)
  const fontFamily = cs.fontFamily

  if (!fontSize || !fontFamily) return null
  return findTypoStyle(fontFamily, fontSize, fontWeight, lineHeight)
}

// ============================================================
// COLOR TOKEN REVERSE MAP (built at runtime from CSS vars)
// ============================================================

// All semantic color token names we care about
const COLOR_TOKEN_NAMES = [
  // Core
  "background", "foreground", "card", "card-foreground", "popover", "popover-foreground",
  // Primary
  "primary", "primary-foreground", "primary-hover", "primary-subtle", "primary-border", "primary-10", "primary-20",
  // Secondary
  "secondary", "secondary-foreground", "secondary-hover",
  // Muted
  "muted", "muted-foreground",
  // Accent
  "accent", "accent-foreground", "accent-selected",
  // Border
  "border", "border-subtle", "border-strong", "border-card", "input",
  // Destructive
  "destructive", "destructive-foreground", "destructive-subtle", "destructive-border",
  // Success
  "success", "success-foreground", "success-subtle", "success-border",
  // Warning
  "warning", "warning-foreground", "warning-subtle", "warning-border",
  // Emphasis
  "emphasis", "emphasis-foreground", "emphasis-subtle", "emphasis-border",
  // Brand
  "brand", "brand-foreground", "brand-hover", "brand-subtle", "brand-border",
  // Ring
  "ring", "ring-error", "ring-brand", "ring-success", "ring-warning", "ring-emphasis",
  // Chart
  "chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "chart-6", "chart-7", "chart-8",
  // Sidebar
  "sidebar-background", "sidebar-foreground", "sidebar-primary", "sidebar-accent", "sidebar-muted", "sidebar-border",
  // Extended
  "ghost", "outline", "surface-raised", "surface-inset", "backdrop", "shadow-color",
]

let _colorMap: Map<string, string> | null = null

/** Parse any CSS color to normalized "r,g,b" key (no alpha) */
function normalizeColor(color: string): string | null {
  // rgb/rgba format
  const rgbMatch = color.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/)
  if (rgbMatch) {
    return `${Math.round(+rgbMatch[1])},${Math.round(+rgbMatch[2])},${Math.round(+rgbMatch[3])}`
  }
  // hex format (#rrggbb or #rgb)
  const hexMatch = color.match(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i)
  if (hexMatch) {
    let hex = hexMatch[1]
    if (hex.length === 3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2]
    const r = parseInt(hex.slice(0, 2), 16)
    const g = parseInt(hex.slice(2, 4), 16)
    const b = parseInt(hex.slice(4, 6), 16)
    return `${r},${g},${b}`
  }
  return null
}

// Priority: more specific tokens should win when RGB collides
// E.g., white (#fff) → "primary-foreground" wins over "card-foreground"
const TOKEN_PRIORITY: Record<string, number> = {
  "primary": 10, "primary-foreground": 10, "primary-hover": 10,
  "foreground": 9, "background": 9,
  "destructive": 8, "destructive-foreground": 8,
  "success": 8, "success-foreground": 8,
  "warning": 8, "warning-foreground": 8,
  "emphasis": 8, "emphasis-foreground": 8,
  "muted-foreground": 7, "muted": 7,
  "secondary": 6, "secondary-foreground": 6,
  "card": 5, "card-foreground": 5,
  "border": 5, "border-subtle": 4, "border-strong": 4,
  "accent": 3, "accent-foreground": 3,
}

/** Build color reverse map from live CSS custom properties */
export function buildColorMap(): Map<string, string> {
  if (_colorMap) return _colorMap

  // Collect all token → rgb entries with priority
  const entries: { key: string; name: string; priority: number }[] = []
  const rootStyle = getComputedStyle(document.documentElement)

  for (const name of COLOR_TOKEN_NAMES) {
    // Try both --color-NAME and --NAME (Tailwind v4 uses both)
    let value = rootStyle.getPropertyValue(`--color-${name}`).trim()
    if (!value) value = rootStyle.getPropertyValue(`--${name}`).trim()
    if (!value) continue

    const key = normalizeColor(value)
    if (key) {
      entries.push({ key, name, priority: TOKEN_PRIORITY[name] ?? 1 })
    }
  }

  // Sort by priority descending — higher priority wins
  entries.sort((a, b) => b.priority - a.priority)

  const map = new Map<string, string>()
  for (const { key, name } of entries) {
    if (!map.has(key)) {
      map.set(key, name)
    }
  }

  _colorMap = map
  return map
}

/** Invalidate cached color map (call on theme change) */
export function resetColorMap() {
  _colorMap = null
}

/** Find color token name from computed CSS color */
export function findColorToken(computedColor: string): { token: string; color: string } | null {
  if (!computedColor || computedColor === "transparent" || computedColor === "rgba(0, 0, 0, 0)") {
    return null
  }
  const map = buildColorMap()
  const key = normalizeColor(computedColor)
  if (key) {
    const token = map.get(key)
    if (token) return { token, color: computedColor }
  }
  return null
}

// ============================================================
// SIZE TOKENS (component sizing variables)
// ============================================================

export const SIZE_MAP: Record<number, string> = {
  16: "checkbox",
  18: "switch/track-h",
  24: "button/xs",
  28: "avatar/xs",
  32: "button/sm",
  33: "switch/track-w",
  36: "button/default",
  40: "button/lg",
  48: "day-cell",
}

export function findSizeToken(px: number): string | null {
  return SIZE_MAP[Math.round(px)] || null
}

// ============================================================
// UTILITY: Format token display string
// ============================================================

/** Format: "md (16px)" or "16px" if no token */
export function formatSpacing(px: number): string {
  const t = findSpacingToken(px)
  if (t) return `${t.token} (${t.px}px)`
  return `${Math.round(px)}px`
}

export function formatRadius(px: number): string {
  const t = findRadiusToken(px)
  if (t) return `${t.token} (${t.px}px)`
  return `${Math.round(px)}px`
}

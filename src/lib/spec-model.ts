/**
 * Spec Inspector Data Model v2
 * Complete Figma property model parity
 *
 * DEV-ONLY
 */

// ============================================================
// CORE SPEC NODE
// ============================================================

export interface SpecNode {
  tagName: string
  className: string
  rect: { x: number; y: number; width: number; height: number }

  // ── Layout (Figma: Auto Layout / Grid Beta) ────────────
  layout: LayoutSpec

  // ── Sizing ─────────────────────────────────────────────
  sizing: SizingSpec

  // ── Spacing (padding + margin) ─────────────────────────
  spacing: SpacingSpec
  margin: SpacingSpec

  // ── Visual (fill, stroke, effects, radius) ─────────────
  visual: VisualSpec

  // ── Typography ─────────────────────────────────────────
  typography: TypographyValue | null

  // ── Position & Constraints ─────────────────────────────
  position: PositionValue | null

  // ── Appearance ─────────────────────────────────────────
  appearance: AppearanceSpec

  // ── Children ───────────────────────────────────────────
  children: SpecNode[]
}

// ============================================================
// LAYOUT
// ============================================================

export interface LayoutSpec {
  mode: "flex" | "grid" | "none"
  direction: "horizontal" | "vertical"
  primaryAlign: "start" | "center" | "end" | "space-between" | "space-around"
  counterAlign: "start" | "center" | "end" | "stretch" | "baseline"
  gap: SpacingValue | { mode: "auto" }
  wrap: boolean
  wrapGap?: SpacingValue
  /** Grid Beta */
  gridColumns?: number
  gridRows?: number
}

// ============================================================
// SIZING
// ============================================================

export interface SizingSpec {
  width: SizingValue
  height: SizingValue
  minWidth?: number
  maxWidth?: number
  minHeight?: number
  maxHeight?: number
  aspectRatio?: number
}

export interface SizingValue {
  mode: "hug" | "fill" | "fixed"
  value: number
  token?: string
}

// ============================================================
// SPACING (padding or margin)
// ============================================================

export interface SpacingSpec {
  paddingTop: SpacingValue
  paddingRight: SpacingValue
  paddingBottom: SpacingValue
  paddingLeft: SpacingValue
}

export interface SpacingValue {
  px: number
  token: string | null
}

// ============================================================
// VISUAL
// ============================================================

export interface VisualSpec {
  // Fill
  fill: ColorValue | null
  fills?: ColorValue[]

  // Stroke
  stroke: StrokeValue | null

  // Corner radius
  radius: RadiusValue

  // Effects
  effects: string[]
  focusRing: string | null
}

export interface ColorValue {
  color: string
  token: string | null
  opacity: number
}

export interface StrokeValue {
  color: string
  token: string | null
  weight: number
  sides: "all" | string[]
  align: "inside" | "center" | "outside"
  dash: "solid" | "dashed"
  cap: "none" | "round" | "square"
  join: "miter" | "bevel" | "round"
}

export interface RadiusValue {
  px: number
  token: string | null
  perCorner?: {
    topLeft: number
    topRight: number
    bottomRight: number
    bottomLeft: number
  }
}

// ============================================================
// TYPOGRAPHY
// ============================================================

export interface TypographyValue {
  styleName: string | null
  cssClass: string | null
  fontFamily: string
  fontSize: number
  fontWeight: number
  lineHeight: number
  color: ColorValue | null
  textAlign: "left" | "center" | "right" | "justify"
  textAlignVertical: "top" | "center" | "bottom"
  letterSpacing: number
  truncate: boolean
  textDecoration: "none" | "underline" | "line-through"
  textTransform: "none" | "uppercase" | "lowercase" | "capitalize"
  paragraphSpacing: number
}

// ============================================================
// POSITION & CONSTRAINTS
// ============================================================

export interface PositionValue {
  mode: "absolute" | "fixed" | "sticky" | "relative"
  top: number | null
  right: number | null
  bottom: number | null
  left: number | null
  constraints?: {
    horizontal: "min" | "max" | "center" | "stretch" | "scale"
    vertical: "min" | "max" | "center" | "stretch" | "scale"
  }
}

// ============================================================
// APPEARANCE
// ============================================================

export interface AppearanceSpec {
  opacity: number
  blendMode: string
  rotation: number
  clipsContent: boolean
  visible: boolean
}

// ============================================================
// FIGMA JSON EXPORT FORMAT
// ============================================================

export interface FigmaSpecJSON {
  // Layout
  layout?: "horizontal" | "vertical"
  gap?: string
  wrapGap?: string
  wrap?: boolean
  primaryAlign?: string
  counterAlign?: string
  gridColumns?: number

  // Spacing
  paddingX?: string
  paddingY?: string

  // Sizing
  width?: number
  height?: number
  widthMode?: "hug" | "fill" | "fixed"
  heightMode?: "hug" | "fill" | "fixed"
  fillWidth?: boolean
  fillHeight?: boolean
  minWidth?: number
  maxWidth?: number
  minHeight?: number
  maxHeight?: number

  // Visual
  fill?: string
  stroke?: string
  strokeWeight?: number
  strokeSides?: string
  strokeAlign?: string
  strokeDash?: number[]
  radius?: string

  // Effects
  effectStyleName?: string
  focusRing?: string

  // Typography
  textStyle?: string
  textFill?: string
  textAlign?: string
  textAlignVertical?: string
  textDecoration?: string
  textTransform?: string
  truncate?: boolean
  paragraphSpacing?: number

  // Appearance
  opacity?: number
  blendMode?: string
  rotation?: number
  clipsContent?: boolean

  // Position
  position?: "absolute"
  x?: number
  y?: number
  constraints?: { horizontal: string; vertical: string }
}

// ============================================================
// CONSTANTS — Options for dropdowns
// ============================================================

export const BLEND_MODES = [
  "normal", "multiply", "screen", "overlay", "darken", "lighten",
  "color-dodge", "color-burn", "hard-light", "soft-light",
  "difference", "exclusion", "hue", "saturation", "color", "luminosity",
] as const

export const EFFECT_STYLES = [
  // Shadows
  "Shadow/xs", "Shadow/sm", "Shadow/md", "Shadow/lg", "Shadow/xl", "Shadow/inner", "Shadow/border",
  // Glass
  "Glass/sm", "Glass/md", "Glass/lg",
  // Rings
  "Ring/default", "Ring/error", "Ring/brand", "Ring/success", "Ring/warning", "Ring/emphasis",
  // Glow
  "Glow/primary",
] as const

export const RING_STYLES = [
  "ring", "ring-error", "ring-brand", "ring-success", "ring-warning", "ring-emphasis",
] as const

export const STROKE_ALIGN_OPTIONS = ["inside", "center", "outside"] as const
export const STROKE_DASH_OPTIONS = ["solid", "dashed"] as const
export const TEXT_DECORATION_OPTIONS = ["none", "underline", "line-through"] as const
export const TEXT_TRANSFORM_OPTIONS = ["none", "uppercase", "lowercase", "capitalize"] as const
export const CONSTRAINT_OPTIONS = ["min", "max", "center", "stretch", "scale"] as const

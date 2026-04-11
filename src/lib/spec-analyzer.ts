/**
 * DOM Analyzer v2 — Complete Figma property extraction
 * Walks DOM elements → SpecNode tree with full property parity
 *
 * DEV-ONLY
 */

import type {
  SpecNode, SpacingValue, SpacingSpec, SizingValue, ColorValue,
  StrokeValue, RadiusValue, TypographyValue, PositionValue,
  LayoutSpec, SizingSpec, VisualSpec, AppearanceSpec, FigmaSpecJSON,
} from "./spec-model"
import {
  findSpacingToken, findRadiusToken, findTypoStyle, findColorToken, findSizeToken,
} from "./spec-tokens"

// ============================================================
// MAIN
// ============================================================

export function analyzeElement(el: HTMLElement): SpecNode {
  const cs = getComputedStyle(el)
  const rect = el.getBoundingClientRect()

  return {
    tagName: el.tagName.toLowerCase(),
    className: el.className || "",
    rect: { x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height) },
    layout: analyzeLayout(el, cs),
    sizing: analyzeSizing(el, cs),
    spacing: analyzeBoxSpacing(cs, "padding"),
    margin: analyzeBoxSpacing(cs, "margin"),
    visual: analyzeVisual(cs),
    typography: analyzeTypography(el, cs),
    position: analyzePosition(cs),
    appearance: analyzeAppearance(cs),
    children: [],
  }
}

export function analyzeTree(el: HTMLElement, maxDepth = 10): SpecNode {
  const node = analyzeElement(el)
  if (maxDepth > 0) {
    node.children = Array.from(el.children)
      .filter((c): c is HTMLElement => c instanceof HTMLElement)
      .filter(c => { const s = getComputedStyle(c); return s.display !== "none" && s.visibility !== "hidden" })
      .map(c => analyzeTree(c, maxDepth - 1))
  }
  return node
}

// ============================================================
// LAYOUT
// ============================================================

function analyzeLayout(el: HTMLElement, cs: CSSStyleDeclaration): LayoutSpec {
  const display = cs.display
  const isFlex = display.includes("flex")
  const isGrid = display.includes("grid")
  const mode = isFlex ? "flex" as const : isGrid ? "grid" as const : "none" as const
  const isColumn = cs.flexDirection === "column" || cs.flexDirection === "column-reverse"

  // Gap: try gap shorthand first, then columnGap as fallback
  const gapRaw = cs.gap
  const colGapPx = parseFloat(cs.columnGap) || 0
  const rowGapPx = parseFloat(cs.rowGap) || 0
  const gapPx = parseFloat(gapRaw) || colGapPx || 0
  const isSpaceBetween = cs.justifyContent === "space-between"
  const gap: LayoutSpec["gap"] = isSpaceBetween ? { mode: "auto" } : mapSpacing(gapPx)

  let gridColumns: number | undefined
  if (isGrid) {
    const cols = cs.gridTemplateColumns
    if (cols && cols !== "none") {
      // Computed value is resolved pixels like "155px 155px" — count values
      gridColumns = cols.split(/\s+/).filter(s => s && s !== "none" && parseFloat(s) > 0).length
    }
  }

  // Wrap gap / row gap (different from column gap)
  const wrapGap = (cs.flexWrap === "wrap" || isGrid) && rowGapPx > 0 && rowGapPx !== gapPx ? mapSpacing(rowGapPx) : undefined

  return {
    mode,
    direction: isColumn ? "vertical" : "horizontal",
    primaryAlign: mapJustify(cs.justifyContent),
    counterAlign: mapAlign(cs.alignItems),
    gap,
    wrap: cs.flexWrap === "wrap",
    wrapGap,
    gridColumns,
  }
}

function mapJustify(v: string): LayoutSpec["primaryAlign"] {
  if (v.includes("center")) return "center"
  if (v.includes("end") || v.includes("right")) return "end"
  if (v.includes("between")) return "space-between"
  if (v.includes("around")) return "space-around"
  return "start"
}

function mapAlign(v: string): LayoutSpec["counterAlign"] {
  if (v.includes("center")) return "center"
  if (v.includes("end")) return "end"
  if (v.includes("stretch")) return "stretch"
  if (v.includes("baseline")) return "baseline"
  return "start"
}

// ============================================================
// SIZING
// ============================================================

function analyzeSizing(el: HTMLElement, cs: CSSStyleDeclaration): SizingSpec {
  return {
    width: inferSizingMode(el, cs, "width"),
    height: inferSizingMode(el, cs, "height"),
    minWidth: parseNonZero(cs.minWidth),
    maxWidth: parseConstraint(cs.maxWidth),
    minHeight: parseNonZero(cs.minHeight),
    maxHeight: parseConstraint(cs.maxHeight),
    aspectRatio: cs.aspectRatio !== "auto" ? parseFloat(cs.aspectRatio) || undefined : undefined,
  }
}

function inferSizingMode(el: HTMLElement, cs: CSSStyleDeclaration, axis: "width" | "height"): SizingValue {
  const parent = el.parentElement
  const parentCs = parent ? getComputedStyle(parent) : null
  const isFlexChild = parentCs?.display.includes("flex") ?? false
  const isGridChild = parentCs?.display.includes("grid") ?? false
  const rect = el.getBoundingClientRect()
  const value = Math.round(axis === "width" ? rect.width : rect.height)
  const flexGrow = parseFloat(cs.flexGrow) || 0
  const classes = el.className?.toString() || ""
  const tag = el.tagName.toLowerCase()

  // Fill detection
  if (axis === "width") {
    // Flex child with flex-grow > 0 → fill
    if (isFlexChild && flexGrow > 0) return { mode: "fill", value }
    // Grid child: "fill" means it stretches to grid cell (default behavior)
    // Only mark as "fill" if it has explicit w-full or stretches beyond content
    if (isGridChild) {
      // In grid, children auto-fill their cell by default
      // Check if there's an explicit width override
      if (/\bw-full\b/.test(classes)) return { mode: "fill", value }
      // Default grid child = auto (fills cell) → "fill" in Figma terms
      return { mode: "fill", value }
    }
  } else {
    if (isFlexChild && flexGrow > 0 && parentCs?.flexDirection === "column") return { mode: "fill", value }
    // Grid child height: auto by default (hug content)
    if (isGridChild && /\bh-full\b/.test(classes)) return { mode: "fill", value }
  }

  // Check for explicit size classes in Tailwind
  const hasExplicitWidth = /\b(w-\[[\d]+|w-\d+(?!\/)|w-full|w-screen)\b/.test(classes) && !/\bw-auto\b/.test(classes)
  const hasExplicitHeight = /\b(h-\[[\d]+|h-\d+(?!\/)|h-full|h-screen)\b/.test(classes) && !/\bh-auto\b/.test(classes)
  const hasExplicitSize = axis === "width" ? hasExplicitWidth : hasExplicitHeight

  // Intrinsic hug elements (buttons, spans, inline)
  const isIntrinsicHug = ["button", "a", "span", "label", "badge"].includes(tag) || cs.display.includes("inline")
  if (isIntrinsicHug) return { mode: "hug", value }

  // Has explicit size class → fixed
  if (hasExplicitSize) {
    return { mode: "fixed", value, token: findSizeToken(value) || undefined }
  }

  // Container elements (div, section, etc.) without explicit size → hug
  // They grow to fit content by default
  const isContainer = ["div", "section", "article", "main", "nav", "aside", "header", "footer", "form", "ul", "ol", "li"].includes(tag)
  if (isContainer && !hasExplicitSize) {
    return { mode: "hug", value }
  }

  // Default: fixed with token lookup
  return { mode: "fixed", value, token: findSizeToken(value) || undefined }
}

function parseNonZero(v: string): number | undefined {
  if (!v || v === "none" || v === "auto" || v === "0px" || v === "0") return undefined
  const px = parseFloat(v)
  return isNaN(px) || px <= 0 ? undefined : Math.round(px)
}

function parseConstraint(v: string): number | undefined {
  if (!v || v === "none" || v === "auto") return undefined
  const px = parseFloat(v)
  return isNaN(px) ? undefined : Math.round(px)
}

// ============================================================
// SPACING (padding or margin)
// ============================================================

function analyzeBoxSpacing(cs: CSSStyleDeclaration, type: "padding" | "margin"): SpacingSpec {
  return {
    paddingTop: mapSpacing(parseFloat(cs[`${type}Top`]) || 0),
    paddingRight: mapSpacing(parseFloat(cs[`${type}Right`]) || 0),
    paddingBottom: mapSpacing(parseFloat(cs[`${type}Bottom`]) || 0),
    paddingLeft: mapSpacing(parseFloat(cs[`${type}Left`]) || 0),
  }
}

function mapSpacing(px: number): SpacingValue {
  const t = findSpacingToken(px)
  return { px: Math.round(px), token: t?.token ?? null }
}

// ============================================================
// VISUAL
// ============================================================

function analyzeVisual(cs: CSSStyleDeclaration): VisualSpec {
  return {
    fill: mapColor(cs.backgroundColor),
    stroke: analyzeStroke(cs),
    radius: analyzeRadius(cs),
    effects: analyzeEffects(cs),
    focusRing: null, // detected from class names
  }
}

function mapColor(color: string): ColorValue | null {
  if (!color || color === "transparent" || color === "rgba(0, 0, 0, 0)") return null
  const rgbaMatch = color.match(/rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)/)
  const opacity = rgbaMatch ? parseFloat(rgbaMatch[4]) : 1
  if (opacity === 0) return null
  const token = findColorToken(color)
  return { color, token: token?.token ?? null, opacity }
}

function analyzeStroke(cs: CSSStyleDeclaration): StrokeValue | null {
  const bw = {
    top: parseFloat(cs.borderTopWidth) || 0,
    right: parseFloat(cs.borderRightWidth) || 0,
    bottom: parseFloat(cs.borderBottomWidth) || 0,
    left: parseFloat(cs.borderLeftWidth) || 0,
  }
  if (bw.top === 0 && bw.right === 0 && bw.bottom === 0 && bw.left === 0) return null

  const borderColor = cs.borderTopColor || cs.borderColor || ""
  const token = findColorToken(borderColor)
  const allSame = bw.top === bw.right && bw.right === bw.bottom && bw.bottom === bw.left
  const sides: "all" | string[] = allSame && bw.top > 0 ? "all" : (
    ["top", "right", "bottom", "left"].filter(s => bw[s as keyof typeof bw] > 0)
  )
  const dashStyle = cs.borderTopStyle || cs.borderStyle || "solid"

  return {
    color: borderColor,
    token: token?.token ?? null,
    weight: Math.max(bw.top, bw.right, bw.bottom, bw.left),
    sides,
    align: "inside", // CSS borders are always "inside" equivalent
    dash: dashStyle === "dashed" ? "dashed" : "solid",
    cap: "none",
    join: "miter",
  }
}

function analyzeRadius(cs: CSSStyleDeclaration): RadiusValue {
  const tl = parseFloat(cs.borderTopLeftRadius) || 0
  const tr = parseFloat(cs.borderTopRightRadius) || 0
  const br = parseFloat(cs.borderBottomRightRadius) || 0
  const bl = parseFloat(cs.borderBottomLeftRadius) || 0
  const allSame = tl === tr && tr === br && br === bl
  const px = Math.round(allSame ? tl : Math.max(tl, tr, br, bl))
  const token = findRadiusToken(px)

  const result: RadiusValue = { px, token: token?.token ?? null }
  if (!allSame) {
    result.perCorner = { topLeft: Math.round(tl), topRight: Math.round(tr), bottomRight: Math.round(br), bottomLeft: Math.round(bl) }
  }
  return result
}

function analyzeEffects(cs: CSSStyleDeclaration): string[] {
  const effects: string[] = []
  const shadow = cs.boxShadow
  if (shadow && shadow !== "none") {
    effects.push(shadow.includes("inset") ? "Shadow/inner" : "Shadow")
  }
  return effects
}

// ============================================================
// TYPOGRAPHY
// ============================================================

function analyzeTypography(el: HTMLElement, cs: CSSStyleDeclaration): TypographyValue | null {
  const hasDirectText = Array.from(el.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())
  const isTextElement = ["SPAN", "P", "H1", "H2", "H3", "H4", "H5", "H6", "LABEL", "A", "BUTTON"].includes(el.tagName)
  if (!hasDirectText && !isTextElement) return null

  const fontSize = parseFloat(cs.fontSize) || 14
  const fontWeight = parseInt(cs.fontWeight) || 400
  const lineHeight = parseFloat(cs.lineHeight) || fontSize * 1.5
  const fontFamily = cs.fontFamily
  const style = findTypoStyle(fontFamily, fontSize, fontWeight, lineHeight)

  return {
    styleName: style?.figmaStyle ?? null,
    cssClass: style?.cssClass ?? null,
    fontFamily: fontFamily.split(",")[0].trim().replace(/['"]/g, ""),
    fontSize: Math.round(fontSize),
    fontWeight,
    lineHeight: Math.round(lineHeight),
    color: mapColor(cs.color),
    textAlign: cs.textAlign as TypographyValue["textAlign"],
    textAlignVertical: "top",
    letterSpacing: parseFloat(cs.letterSpacing) || 0,
    truncate: cs.textOverflow === "ellipsis" || (cs.overflow === "hidden" && cs.whiteSpace === "nowrap"),
    textDecoration: cs.textDecorationLine?.includes("underline") ? "underline" : cs.textDecorationLine?.includes("line-through") ? "line-through" : "none",
    textTransform: (cs.textTransform === "uppercase" || cs.textTransform === "lowercase" || cs.textTransform === "capitalize") ? cs.textTransform : "none",
    paragraphSpacing: 0,
  }
}

// ============================================================
// POSITION
// ============================================================

function analyzePosition(cs: CSSStyleDeclaration): PositionValue | null {
  const pos = cs.position
  if (pos !== "absolute" && pos !== "fixed" && pos !== "sticky") return null
  return {
    mode: pos as PositionValue["mode"],
    top: cs.top !== "auto" ? parseFloat(cs.top) : null,
    right: cs.right !== "auto" ? parseFloat(cs.right) : null,
    bottom: cs.bottom !== "auto" ? parseFloat(cs.bottom) : null,
    left: cs.left !== "auto" ? parseFloat(cs.left) : null,
  }
}

// ============================================================
// APPEARANCE
// ============================================================

function analyzeAppearance(cs: CSSStyleDeclaration): AppearanceSpec {
  // Parse rotation from transform
  let rotation = 0
  const transformMatch = cs.transform?.match(/rotate\(([-\d.]+)deg\)/)
  if (transformMatch) rotation = parseFloat(transformMatch[1])

  return {
    opacity: parseFloat(cs.opacity) || 1,
    blendMode: cs.mixBlendMode || "normal",
    rotation,
    clipsContent: cs.overflow === "hidden" || cs.overflow === "clip",
    visible: cs.display !== "none" && cs.visibility !== "hidden",
  }
}

// ============================================================
// FIGMA JSON CONVERTER
// ============================================================

export function toFigmaJSON(node: SpecNode): FigmaSpecJSON {
  const json: FigmaSpecJSON = {}

  // Layout
  if (node.layout.mode !== "none") {
    json.layout = node.layout.direction
    if (node.layout.primaryAlign !== "start") json.primaryAlign = node.layout.primaryAlign
    if (node.layout.counterAlign !== "start") json.counterAlign = node.layout.counterAlign
    if ("mode" in node.layout.gap) { json.gap = "auto" }
    else { json.gap = node.layout.gap.token || String(node.layout.gap.px) }
    if (node.layout.wrap) json.wrap = true
    if (node.layout.wrapGap) json.wrapGap = node.layout.wrapGap.token || String(node.layout.wrapGap.px)
    if (node.layout.gridColumns) json.gridColumns = node.layout.gridColumns
  }

  // Spacing
  const { paddingTop: pt, paddingRight: pr, paddingBottom: pb, paddingLeft: pl } = node.spacing
  if (pl.px === pr.px) json.paddingX = pl.token || (pl.px === 0 ? "none" : String(pl.px))
  if (pt.px === pb.px) json.paddingY = pt.token || (pt.px === 0 ? "none" : String(pt.px))

  // Sizing
  const { width: w, height: h } = node.sizing
  if (w.mode === "fill") json.fillWidth = true
  else if (w.mode === "hug") json.widthMode = "hug"
  else json.width = w.value
  if (h.mode === "fill") json.fillHeight = true
  else if (h.mode === "hug") json.heightMode = "hug"
  else { json.height = h.value; json.heightMode = "fixed" }
  if (node.sizing.minWidth) json.minWidth = node.sizing.minWidth
  if (node.sizing.maxWidth) json.maxWidth = node.sizing.maxWidth
  if (node.sizing.minHeight) json.minHeight = node.sizing.minHeight
  if (node.sizing.maxHeight) json.maxHeight = node.sizing.maxHeight

  // Visual
  if (node.visual.fill) json.fill = node.visual.fill.token || undefined
  if (node.visual.stroke) {
    json.stroke = node.visual.stroke.token || undefined
    json.strokeWeight = node.visual.stroke.weight
    if (node.visual.stroke.sides !== "all") json.strokeSides = (node.visual.stroke.sides as string[]).join(",")
    if (node.visual.stroke.align !== "inside") json.strokeAlign = node.visual.stroke.align
    if (node.visual.stroke.dash !== "solid") json.strokeDash = [4, 4]
  }
  json.radius = node.visual.radius.token || (node.visual.radius.px === 0 ? "none" : String(node.visual.radius.px))
  if (node.visual.effects.length) json.effectStyleName = node.visual.effects[0]
  if (node.visual.focusRing) json.focusRing = node.visual.focusRing

  // Typography
  if (node.typography) {
    json.textStyle = node.typography.styleName || undefined
    json.textFill = node.typography.color?.token || undefined
    if (node.typography.textAlign !== "left" && node.typography.textAlign !== "start") json.textAlign = node.typography.textAlign
    if (node.typography.truncate) json.truncate = true
    if (node.typography.textDecoration !== "none") json.textDecoration = node.typography.textDecoration
    if (node.typography.textTransform !== "none") json.textTransform = node.typography.textTransform
  }

  // Appearance
  if (node.appearance.opacity < 1) json.opacity = node.appearance.opacity
  if (node.appearance.blendMode !== "normal") json.blendMode = node.appearance.blendMode
  if (node.appearance.rotation !== 0) json.rotation = node.appearance.rotation
  if (node.appearance.clipsContent) json.clipsContent = true

  // Position
  if (node.position) {
    json.position = "absolute"
    if (node.position.left != null) json.x = Math.round(node.position.left)
    if (node.position.top != null) json.y = Math.round(node.position.top)
    if (node.position.constraints) json.constraints = node.position.constraints
  }

  return Object.fromEntries(Object.entries(json).filter(([, v]) => v !== undefined)) as FigmaSpecJSON
}

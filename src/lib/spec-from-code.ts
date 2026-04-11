/**
 * Spec From Code — Parse Tailwind classes + inline styles from element
 * Single source of truth for both Thuận (JSON) and Tèo (Figma compare)
 *
 * Reads Tailwind classes from className + inline styles from style attribute
 * → maps to Figma properties with maximum accuracy.
 * Priority: className > inline style (class values NOT overwritten by inline)
 *
 * DEV-ONLY
 */

import type { FigmaSpecJSON } from "./spec-model"
import { findSpacingToken, findRadiusToken, findTypoStyle, findTypoStyleByLegacyClass, findTypoStyleByComputed, findColorToken, buildColorMap } from "./spec-tokens"

// ============================================================
// TAILWIND → FIGMA MAPPING TABLES
// ============================================================

/** Tailwind spacing class suffix → token name */
const TW_SPACING: Record<string, string> = {
  "0": "none", "px": "px", "0.5": "4xs", "1": "3xs", "1.5": "2xs",
  "2": "xs", "3": "sm", "4": "md", "5": "lg", "6": "xl",
  "8": "2xl", "10": "3xl", "12": "4xl", "14": "5xl", "16": "6xl",
  // Named tokens (Tailwind v4 custom)
  "none": "none", "4xs": "4xs", "3xs": "3xs", "2xs": "2xs",
  "xs": "xs", "sm": "sm", "md": "md", "lg": "lg", "xl": "xl",
  "2xl": "2xl", "3xl": "3xl", "4xl": "4xl", "5xl": "5xl", "6xl": "6xl",
}

/** Tailwind radius suffix → token name */
const TW_RADIUS: Record<string, string> = {
  "none": "none", "sm": "sm", "md": "md", "": "md", "lg": "lg",
  "xl": "xl", "2xl": "2xl", "3xl": "3xl", "full": "full",
  "[2px]": "xs", "[10px]": "10",
}

/** Tailwind height class → pixel value */
const TW_HEIGHT: Record<string, number> = {
  "6": 24, "7": 28, "8": 32, "9": 36, "10": 40, "11": 44, "12": 48,
  "14": 56, "16": 64, "xl": 24, "2xl": 32, "3xl": 40,
}

/** sp-* CSS class → Figma text style name */
const SP_TO_FIGMA: Record<string, string> = {
  "sp-h1": "SP/H1", "sp-h2": "SP/H2", "sp-h3": "SP/H3", "sp-h4": "SP/H4", "sp-h5": "SP/H5",
  "sp-body-lg": "SP/Body LG", "sp-body": "SP/Body",
  "sp-body-medium": "SP/Body Medium", "sp-body-semibold": "SP/Body Semibold",
  "sp-body-sm": "SP/Body SM",
  "sp-label": "SP/Label", "sp-label-uppercase": "SP/Label Uppercase",
  "sp-caption": "SP/Caption", "sp-overline": "SP/Overline",
  "sp-mini": "SP/Mini", "sp-detail": "SP/Detail", "sp-micro": "SP/Micro",
  "sp-kpi-hero": "SP/KPI Hero", "sp-kpi-lg": "SP/KPI LG",
  "sp-kpi-md": "SP/KPI MD", "sp-kpi-sm": "SP/KPI SM",
  "sp-data": "SP/Data", "sp-data-sm": "SP/Data SM", "sp-data-xs": "SP/Data XS",
  "sp-order-id": "SP/Order ID", "sp-code": "SP/Code",
}

// ============================================================
// HELPERS: Extract arbitrary Tailwind values
// ============================================================

/** Extract px value from arbitrary class like `gap-[20px]` or `w-[400px]` */
function extractArbitraryPx(val: string): number | null {
  const m = val.match(/^\[(.+?)\]$/)
  if (!m) return null
  const inner = m[1]
  // px values
  if (inner.endsWith("px")) return parseInt(inner)
  // rem values (assume 16px base)
  if (inner.endsWith("rem")) return parseFloat(inner) * 16
  // raw numbers
  const n = parseFloat(inner)
  return isNaN(n) ? null : n
}

/** Try to resolve a Tailwind spacing value (named, numeric, or arbitrary) to token */
function resolveSpacing(val: string): string {
  // Named or numeric token
  if (TW_SPACING[val]) return TW_SPACING[val]
  // Arbitrary value like [20px]
  const px = extractArbitraryPx(val)
  if (px !== null) {
    const token = findSpacingToken(px)
    return token ? token.token : String(px)
  }
  return val
}

/** Parse CSS px/rem value to number */
function parseCssLength(val: string): number | null {
  if (!val) return null
  const trimmed = val.trim()
  if (trimmed.endsWith("px")) return parseFloat(trimmed)
  if (trimmed.endsWith("rem")) return parseFloat(trimmed) * 16
  if (trimmed.endsWith("em")) return parseFloat(trimmed) * 16 // rough estimate
  if (trimmed.endsWith("%")) return null // can't convert % to px
  const n = parseFloat(trimmed)
  return isNaN(n) ? null : n
}

// ============================================================
// MAIN PARSER: className + inline style → FigmaSpecJSON
// ============================================================

/** Figma node type — matches Figma's internal type system */
export type FigmaNodeType = "FRAME" | "TEXT" | "RECTANGLE" | "VECTOR" | "COMPONENT" | "GROUP"

/** Confidence level for parsed properties */
export type PropConfidence = "high" | "medium" | "low"

export interface CodeSpec {
  /** Raw classes for reference */
  classes: string[]
  /** Figma-ready JSON (same format as plugin uses) */
  figma: FigmaSpecJSON
  /** Source info */
  source: {
    hasLayout: boolean
    isGrid: boolean
    isFlex: boolean
    hasText: boolean
    /** Inferred Figma node type */
    figmaNodeType: FigmaNodeType
    /** Inline styles detected (not from classes) */
    inlineStyles: Record<string, string>
    /** Properties sourced from inline styles (not classes) */
    inlineSourced: string[]
    /** Confidence level per property: class=high, inline=medium, computed=low */
    confidence: Record<string, PropConfidence>
  }
}

/** Infer Figma node type from DOM element + parsed spec */
function inferFigmaNodeType(el: HTMLElement, hasLayout: boolean, hasText: boolean): FigmaNodeType {
  const tag = el.tagName.toLowerCase()
  if (tag === "img") return "RECTANGLE"
  if (tag === "svg") return "VECTOR"
  if (el.hasAttribute("data-figma")) return "COMPONENT"
  if (hasLayout) return "FRAME"
  // Text-only: no child elements, has text content
  if (el.children.length === 0 && el.textContent?.trim()) return "TEXT"
  return "FRAME"
}

/** Parse element's className + inline style → accurate Figma spec */
export function parseElementSpec(el: HTMLElement): CodeSpec {
  const className = el.className?.toString() || ""
  const classes = className.split(/\s+/).filter(Boolean)
  const inlineStyle = el.getAttribute("style") || ""
  const figma: FigmaSpecJSON = {}
  const inlineSourced: string[] = [] // track which props came from inline styles
  const confidence: Record<string, PropConfidence> = {} // track confidence per property

  // Parse inline styles into key-value map
  const inlineStyles: Record<string, string> = {}
  if (inlineStyle) {
    inlineStyle.split(";").forEach(s => {
      const colonIdx = s.indexOf(":")
      if (colonIdx < 0) return
      const key = s.slice(0, colonIdx).trim().replace(/([A-Z])/g, "-$1").toLowerCase()
      const val = s.slice(colonIdx + 1).trim()
      if (key && val) inlineStyles[key] = val
    })
  }

  // ── LAYOUT (from classes) ──
  let isFlex = classes.some(c => c === "flex" || c === "inline-flex")
  let isGrid = classes.some(c => c.startsWith("grid") && !c.startsWith("grid-cols")) || false

  // Fallback: inline style display
  if (!isFlex && !isGrid) {
    if (inlineStyles["display"] === "flex" || inlineStyles["display"] === "inline-flex") {
      isFlex = true
      inlineSourced.push("layout")
    } else if (inlineStyles["display"] === "grid" || inlineStyles["display"] === "inline-grid") {
      isGrid = true
      inlineSourced.push("layout")
    }
  }

  const hasLayout = isFlex || isGrid

  if (isFlex) {
    const isCol = classes.includes("flex-col") || classes.includes("flex-col-reverse") ||
      inlineStyles["flex-direction"] === "column" || inlineStyles["flex-direction"] === "column-reverse"
    figma.layout = isCol ? "vertical" : "horizontal"
    if (classes.includes("flex-wrap") || inlineStyles["flex-wrap"] === "wrap") figma.wrap = true
  }

  if (isGrid) {
    figma.layout = "horizontal"
    const colClass = classes.find(c => c.startsWith("grid-cols-"))
    if (colClass) {
      const n = parseInt(colClass.replace("grid-cols-", ""))
      if (n > 0) figma.gridColumns = n
    } else if (inlineStyles["grid-template-columns"]) {
      // Count repeat() or space-separated column defs
      const gtc = inlineStyles["grid-template-columns"]
      const repeatMatch = gtc.match(/repeat\(\s*(\d+)/)
      if (repeatMatch) {
        figma.gridColumns = parseInt(repeatMatch[1])
        inlineSourced.push("gridColumns")
      } else {
        const cols = gtc.trim().split(/\s+/).length
        if (cols > 0) { figma.gridColumns = cols; inlineSourced.push("gridColumns") }
      }
    }
  }

  // ── ALIGNMENT (classes first, inline fallback) ──
  for (const c of classes) {
    if (c === "justify-start") figma.primaryAlign = "start"
    else if (c === "justify-center") figma.primaryAlign = "center"
    else if (c === "justify-end") figma.primaryAlign = "end"
    else if (c === "justify-between") figma.gap = "auto"

    if (c === "items-start") figma.counterAlign = "start"
    else if (c === "items-center") figma.counterAlign = "center"
    else if (c === "items-end") figma.counterAlign = "end"
    else if (c === "items-stretch") figma.counterAlign = "stretch"
    else if (c === "items-baseline") figma.counterAlign = "baseline"
  }

  // Inline alignment fallback
  if (!figma.primaryAlign && figma.gap !== "auto" && inlineStyles["justify-content"]) {
    const jc = inlineStyles["justify-content"]
    const jcMap: Record<string, string> = {
      "flex-start": "start", "start": "start", "center": "center",
      "flex-end": "end", "end": "end", "space-between": "auto",
    }
    if (jc === "space-between") { figma.gap = "auto"; inlineSourced.push("gap") }
    else if (jcMap[jc]) { figma.primaryAlign = jcMap[jc]; inlineSourced.push("primaryAlign") }
  }
  if (!figma.counterAlign && inlineStyles["align-items"]) {
    const ai = inlineStyles["align-items"]
    const aiMap: Record<string, string> = {
      "flex-start": "start", "start": "start", "center": "center",
      "flex-end": "end", "end": "end", "stretch": "stretch", "baseline": "baseline",
    }
    if (aiMap[ai]) { figma.counterAlign = aiMap[ai]; inlineSourced.push("counterAlign") }
  }

  // ── GAP (classes: gap-*, space-y-*, space-x-*) ──
  if (figma.gap !== "auto") {
    // Standard gap classes
    const gapClass = classes.find(c => c.startsWith("gap-") && !c.startsWith("gap-x-") && !c.startsWith("gap-y-"))
    if (gapClass) {
      figma.gap = resolveSpacing(gapClass.replace("gap-", ""))
    }
    // space-y-* / space-x-* → treated as gap (Tailwind uses margin but visually = gap)
    if (!figma.gap) {
      const spaceYClass = classes.find(c => c.startsWith("space-y-"))
      if (spaceYClass) {
        figma.gap = resolveSpacing(spaceYClass.replace("space-y-", ""))
      }
      const spaceXClass = classes.find(c => c.startsWith("space-x-"))
      if (spaceXClass) {
        figma.gap = resolveSpacing(spaceXClass.replace("space-x-", ""))
      }
    }
    // Inline gap fallback
    if (!figma.gap && inlineStyles["gap"]) {
      const px = parseCssLength(inlineStyles["gap"])
      if (px !== null) {
        const token = findSpacingToken(px)
        figma.gap = token ? token.token : String(px)
        inlineSourced.push("gap")
      }
    }
  }

  // Wrap gap (gap-y when horizontal, gap-x when vertical)
  const gapYClass = classes.find(c => c.startsWith("gap-y-"))
  if (gapYClass) {
    const val = resolveSpacing(gapYClass.replace("gap-y-", ""))
    if (figma.layout === "horizontal") figma.wrapGap = val
  }
  if (!figma.wrapGap && inlineStyles["row-gap"]) {
    const px = parseCssLength(inlineStyles["row-gap"])
    if (px !== null && figma.layout === "horizontal") {
      const token = findSpacingToken(px)
      figma.wrapGap = token ? token.token : String(px)
      inlineSourced.push("wrapGap")
    }
  }

  // ── PADDING (classes + arbitrary + inline fallback) ──
  let padX: string | undefined, padY: string | undefined
  let padT: string | undefined, padR: string | undefined, padB: string | undefined, padL: string | undefined

  for (const c of classes) {
    // Handle arbitrary: p-[12px], px-[16px], etc.
    if (c.match(/^p-\[/) && !c.startsWith("px-") && !c.startsWith("py-") && !c.startsWith("pt-") && !c.startsWith("pr-") && !c.startsWith("pb-") && !c.startsWith("pl-")) {
      const val = resolveSpacing(c.replace("p-", ""))
      padX = padY = val
    }
    else if (c.startsWith("p-") && !c.startsWith("px-") && !c.startsWith("py-") && !c.startsWith("pt-") && !c.startsWith("pr-") && !c.startsWith("pb-") && !c.startsWith("pl-") && !c.startsWith("p-[")) {
      const val = c.replace("p-", "")
      padX = padY = TW_SPACING[val] || val
    }
    else if (c.startsWith("px-")) { padX = resolveSpacing(c.replace("px-", "")) }
    else if (c.startsWith("py-")) { padY = resolveSpacing(c.replace("py-", "")) }
    else if (c.startsWith("pt-")) { padT = resolveSpacing(c.replace("pt-", "")) }
    else if (c.startsWith("pr-")) { padR = resolveSpacing(c.replace("pr-", "")) }
    else if (c.startsWith("pb-")) { padB = resolveSpacing(c.replace("pb-", "")) }
    else if (c.startsWith("pl-")) { padL = resolveSpacing(c.replace("pl-", "")) }
  }

  // Consolidate padding from classes
  if (padX) figma.paddingX = padX
  else if (padL || padR) figma.paddingX = padL || padR
  if (padY) figma.paddingY = padY
  else if (padT || padB) figma.paddingY = padT || padB

  // Inline padding fallback (only if classes didn't set)
  if (!figma.paddingX && !figma.paddingY) {
    // padding shorthand
    if (inlineStyles["padding"]) {
      const px = parseCssLength(inlineStyles["padding"])
      if (px !== null) {
        const token = findSpacingToken(px)
        const val = token ? token.token : String(px)
        figma.paddingX = val; figma.paddingY = val
        inlineSourced.push("paddingX", "paddingY")
      }
    }
    // padding-left/right → paddingX
    if (inlineStyles["padding-left"] || inlineStyles["padding-right"]) {
      const px = parseCssLength(inlineStyles["padding-left"] || inlineStyles["padding-right"]!)
      if (px !== null && !figma.paddingX) {
        const token = findSpacingToken(px)
        figma.paddingX = token ? token.token : String(px)
        inlineSourced.push("paddingX")
      }
    }
    // padding-top/bottom → paddingY
    if (inlineStyles["padding-top"] || inlineStyles["padding-bottom"]) {
      const px = parseCssLength(inlineStyles["padding-top"] || inlineStyles["padding-bottom"]!)
      if (px !== null && !figma.paddingY) {
        const token = findSpacingToken(px)
        figma.paddingY = token ? token.token : String(px)
        inlineSourced.push("paddingY")
      }
    }
  }

  // ── SIZING (classes + inline fallback) ──
  // Width
  if (classes.includes("w-full") || classes.includes("flex-1")) {
    figma.fillWidth = true
  } else if (classes.includes("w-auto") || classes.includes("w-fit")) {
    figma.widthMode = "hug"
  } else {
    const wClass = classes.find(c => c.match(/^w-\d+$/) || c.match(/^w-\[.+\]$/))
    if (wClass) {
      const raw = wClass.replace("w-", "")
      const px = extractArbitraryPx(raw) ?? parseInt(raw)
      if (!isNaN(px) && px > 0) figma.width = px
    }
  }

  // Height
  if (classes.includes("h-full")) {
    figma.fillHeight = true
  } else if (classes.includes("h-auto") || classes.includes("h-fit")) {
    figma.heightMode = "hug"
  } else {
    const hClass = classes.find(c => c.match(/^h-\d+$/) || c.match(/^h-\[.+\]$/))
    if (hClass) {
      const raw = hClass.replace("h-", "")
      const px = extractArbitraryPx(raw) ?? TW_HEIGHT[raw] ?? parseInt(raw)
      if (px && px > 0) { figma.height = px; figma.heightMode = "fixed" }
    }
  }

  // Inline sizing fallback
  if (figma.width === undefined && !figma.fillWidth && figma.widthMode === undefined && inlineStyles["width"]) {
    const px = parseCssLength(inlineStyles["width"])
    if (px !== null && px > 0) { figma.width = Math.round(px); inlineSourced.push("width") }
  }
  if (figma.height === undefined && !figma.fillHeight && figma.heightMode === undefined && inlineStyles["height"]) {
    const px = parseCssLength(inlineStyles["height"])
    if (px !== null && px > 0) { figma.height = Math.round(px); figma.heightMode = "fixed"; inlineSourced.push("height") }
  }

  // Min/Max width from classes
  const maxWClass = classes.find(c => c.startsWith("max-w-"))
  if (maxWClass) {
    const val = maxWClass.replace("max-w-", "")
    const known: Record<string, number> = { xs: 320, sm: 384, md: 448, lg: 512, xl: 576, "2xl": 672 }
    figma.maxWidth = known[val] || parseInt(val.replace(/[\[\]px]/g, "")) || undefined
  }
  const minWClass = classes.find(c => c.startsWith("min-w-"))
  if (minWClass) {
    const val = minWClass.replace("min-w-", "")
    const px = extractArbitraryPx(val) ?? parseInt(val)
    if (!isNaN(px) && px > 0) figma.minWidth = px
  }

  // Inline min/max fallback
  if (figma.maxWidth === undefined && inlineStyles["max-width"]) {
    const px = parseCssLength(inlineStyles["max-width"])
    if (px !== null) { figma.maxWidth = Math.round(px); inlineSourced.push("maxWidth") }
  }
  if (figma.minWidth === undefined && inlineStyles["min-width"]) {
    const px = parseCssLength(inlineStyles["min-width"])
    if (px !== null) { figma.minWidth = Math.round(px); inlineSourced.push("minWidth") }
  }
  if (inlineStyles["min-height"]) {
    const px = parseCssLength(inlineStyles["min-height"])
    if (px !== null) { figma.minHeight = Math.round(px); inlineSourced.push("minHeight") }
  }
  if (inlineStyles["max-height"]) {
    const px = parseCssLength(inlineStyles["max-height"])
    if (px !== null) { figma.maxHeight = Math.round(px); inlineSourced.push("maxHeight") }
  }

  // ── FILL (background) ──
  const bgClass = classes.find(c =>
    c.startsWith("bg-") && !c.startsWith("bg-gradient") && !c.startsWith("bg-clip") && !c.startsWith("bg-no-repeat") && !c.startsWith("bg-cover") && !c.startsWith("bg-center")
  )
  if (bgClass) {
    if (bgClass.startsWith("bg-[")) {
      // Arbitrary: bg-[#abc123] or bg-[rgb(...)]
      const inner = bgClass.slice(4, -1) // strip bg-[ and ]
      figma.fill = inner
    } else {
      const token = bgClass.replace("bg-", "")
      if (!["transparent", "current", "inherit", "none"].includes(token)) {
        figma.fill = token
      }
    }
  }
  // Inline background fallback
  if (!figma.fill) {
    const bgColor = inlineStyles["background-color"] || inlineStyles["background"]
    if (bgColor && bgColor !== "transparent" && !bgColor.includes("gradient")) {
      const colorResult = findColorToken(bgColor)
      if (colorResult) { figma.fill = colorResult.token; inlineSourced.push("fill") }
      else { figma.fill = bgColor; inlineSourced.push("fill") }
    }
  }

  // ── STROKE (border) ──
  const hasBorder = classes.includes("border") || classes.some(c =>
    c.startsWith("border-") && !["border-b", "border-t", "border-l", "border-r"].some(s => c === s)
    && !c.startsWith("border-[") && !c.startsWith("border-b-") && !c.startsWith("border-t-")
    && !c.startsWith("border-l-") && !c.startsWith("border-r-")
  )
  if (hasBorder) {
    const borderColorClass = classes.find(c =>
      c.startsWith("border-") && !["border-b", "border-t", "border-l", "border-r", "border-x", "border-y"].includes(c)
      && !c.startsWith("border-[") && c !== "border"
      && !c.startsWith("border-b-") && !c.startsWith("border-t-") && !c.startsWith("border-l-") && !c.startsWith("border-r-")
    )
    if (borderColorClass) {
      figma.stroke = borderColorClass.replace("border-", "")
    } else {
      figma.stroke = "border"
    }
    figma.strokeWeight = 1

    // Per-side borders
    const sides: string[] = []
    if (classes.includes("border-t") || classes.includes("border-y") || classes.includes("border")) sides.push("top")
    if (classes.includes("border-r") || classes.includes("border-x") || classes.includes("border")) sides.push("right")
    if (classes.includes("border-b") || classes.includes("border-y") || classes.includes("border")) sides.push("bottom")
    if (classes.includes("border-l") || classes.includes("border-x") || classes.includes("border")) sides.push("left")
    if (sides.length > 0 && sides.length < 4) {
      figma.strokeSides = sides.join(",")
    }
  }
  // Inline border fallback
  if (!figma.stroke) {
    const borderStyle = inlineStyles["border"] || inlineStyles["border-color"]
    if (borderStyle) {
      // Try to extract color from border shorthand
      const colorResult = findColorToken(borderStyle)
      if (colorResult) { figma.stroke = colorResult.token; figma.strokeWeight = 1; inlineSourced.push("stroke") }
    }
    if (inlineStyles["border-width"]) {
      const px = parseCssLength(inlineStyles["border-width"])
      if (px !== null) { figma.strokeWeight = px; inlineSourced.push("strokeWeight") }
    }
  }

  // ── RADIUS (classes + inline fallback) ──
  const radiusClass = classes.find(c => c.startsWith("rounded"))
  if (radiusClass) {
    if (radiusClass === "rounded") {
      figma.radius = "md"
    } else {
      const val = radiusClass.replace("rounded-", "")
      figma.radius = TW_RADIUS[val] || val
    }
  }
  // Inline radius fallback
  if (!figma.radius && inlineStyles["border-radius"]) {
    const px = parseCssLength(inlineStyles["border-radius"])
    if (px !== null) {
      const token = findRadiusToken(px)
      figma.radius = token ? token.token : String(px)
      inlineSourced.push("radius")
    }
  }

  // ── TYPOGRAPHY (classes: sp-* → typo-* legacy → inline → computed fallback) ──
  const spClass = classes.find(c => c.startsWith("sp-") && SP_TO_FIGMA[c])
  if (spClass) {
    figma.textStyle = SP_TO_FIGMA[spClass]
  }
  // Legacy typo-* class fallback
  if (!figma.textStyle) {
    const typoClass = classes.find(c => c.startsWith("typo-"))
    if (typoClass) {
      const mapped = findTypoStyleByLegacyClass(typoClass)
      if (mapped) {
        figma.textStyle = mapped
        inlineSourced.push("textStyle")
      }
    }
  }
  // Inline typography fallback — try to match font properties to SP style
  if (!figma.textStyle) {
    const fontSize = inlineStyles["font-size"] ? parseCssLength(inlineStyles["font-size"]) : null
    const fontWeight = inlineStyles["font-weight"] ? parseInt(inlineStyles["font-weight"]) : null
    const lineHeight = inlineStyles["line-height"] ? parseCssLength(inlineStyles["line-height"]) : null
    const fontFamily = inlineStyles["font-family"] || ""

    if (fontSize && fontWeight && lineHeight && fontFamily) {
      const match = findTypoStyle(fontFamily, fontSize, fontWeight, lineHeight)
      if (match) {
        figma.textStyle = match.figmaStyle
        inlineSourced.push("textStyle")
      }
    }
  }
  // Computed style fallback (lowest confidence) — only for text elements
  if (!figma.textStyle && el.children.length === 0 && el.textContent?.trim()) {
    const computed = findTypoStyleByComputed(el)
    if (computed) {
      figma.textStyle = computed.figmaStyle
      confidence["textStyle"] = "low"
    }
  }

  // Text color (classes + inline fallback)
  const textColorClass = classes.find(c => c.startsWith("text-") && !c.match(/^text-(xs|sm|base|lg|xl|2xl|3xl|left|center|right|justify|wrap|nowrap|ellipsis)/))
  if (textColorClass) {
    figma.textFill = textColorClass.replace("text-", "")
  }
  if (!figma.textFill && inlineStyles["color"]) {
    const colorResult = findColorToken(inlineStyles["color"])
    if (colorResult) { figma.textFill = colorResult.token; inlineSourced.push("textFill") }
  }

  // Text align (classes + inline fallback)
  if (classes.includes("text-left")) figma.textAlign = "left"
  else if (classes.includes("text-center")) figma.textAlign = "center"
  else if (classes.includes("text-right")) figma.textAlign = "right"

  if (!figma.textAlign && inlineStyles["text-align"]) {
    const ta = inlineStyles["text-align"]
    if (["left", "center", "right"].includes(ta)) { figma.textAlign = ta; inlineSourced.push("textAlign") }
  }

  // Truncate
  if (classes.includes("truncate") || classes.includes("text-ellipsis")) {
    figma.truncate = true
  }

  // ── APPEARANCE (classes + inline fallback) ──
  if (classes.includes("overflow-hidden")) {
    figma.clipsContent = true
  } else if (inlineStyles["overflow"] === "hidden") {
    figma.clipsContent = true
    inlineSourced.push("clipsContent")
  }

  const opacityClass = classes.find(c => c.startsWith("opacity-"))
  if (opacityClass) {
    const val = parseInt(opacityClass.replace("opacity-", ""))
    if (!isNaN(val)) figma.opacity = val / 100
  }
  if (figma.opacity === undefined && inlineStyles["opacity"]) {
    const val = parseFloat(inlineStyles["opacity"])
    if (!isNaN(val)) { figma.opacity = val; inlineSourced.push("opacity") }
  }

  // ── EFFECTS ──
  const shadowClass = classes.find(c => c.startsWith("shadow") && c !== "shadow-none")
  if (shadowClass) {
    const shadowMap: Record<string, string> = {
      "shadow-xs": "Shadow/xs", "shadow-sm": "Shadow/sm", "shadow-md": "Shadow/md",
      "shadow-lg": "Shadow/lg", "shadow-xl": "Shadow/xl", "shadow-inner": "Shadow/inner",
      "shadow": "Shadow/sm",
    }
    figma.effectStyleName = shadowMap[shadowClass]
  }

  const ringClass = classes.find(c => c.startsWith("ring-") && !c.startsWith("ring-["))
  if (ringClass) {
    figma.focusRing = ringClass.replace("ring-", "")
  }

  // ── POSITION (classes + inline fallback) ──
  if (classes.includes("absolute")) {
    figma.position = "absolute"
  } else if (inlineStyles["position"] === "absolute") {
    figma.position = "absolute"
    inlineSourced.push("position")
  }

  // Position offsets (inline)
  if (figma.position === "absolute") {
    if (inlineStyles["left"]) {
      const px = parseCssLength(inlineStyles["left"])
      if (px !== null) { figma.x = Math.round(px); inlineSourced.push("x") }
    }
    if (inlineStyles["top"]) {
      const px = parseCssLength(inlineStyles["top"])
      if (px !== null) { figma.y = Math.round(px); inlineSourced.push("y") }
    }
  }

  // ── ROTATION (inline only) ──
  if (inlineStyles["transform"]) {
    const rotMatch = inlineStyles["transform"].match(/rotate\(\s*([-\d.]+)deg\s*\)/)
    if (rotMatch) {
      figma.rotation = parseFloat(rotMatch[1])
      inlineSourced.push("rotation")
    }
  }

  // Clean undefined values
  const cleaned = Object.fromEntries(
    Object.entries(figma).filter(([, v]) => v !== undefined && v !== null)
  ) as FigmaSpecJSON

  const hasText = !!spClass || !!textColorClass || !!figma.textStyle || !!figma.textFill
  const figmaNodeType = inferFigmaNodeType(el, hasLayout, hasText)

  // Build confidence map: class-sourced = high, inline-sourced = medium
  for (const key of Object.keys(cleaned)) {
    confidence[key] = inlineSourced.includes(key) ? "medium" : "high"
  }

  return {
    classes,
    figma: cleaned,
    source: {
      hasLayout,
      isGrid,
      isFlex,
      hasText,
      figmaNodeType,
      inlineStyles,
      inlineSourced,
      confidence,
    },
  }
}

// ============================================================
// ELEMENT TREE PARSER (recursive)
// ============================================================

export interface CodeSpecNode {
  tagName: string
  name: string
  classes: string[]
  spec: FigmaSpecJSON
  rect: { width: number; height: number }
  textContent?: string
  children: CodeSpecNode[]
}

/** Parse full element tree from code classes */
export function parseElementTree(el: HTMLElement, maxDepth = 8): CodeSpecNode {
  const parsed = parseElementSpec(el)
  const rect = el.getBoundingClientRect()

  // Get display name
  const figmaName = el.getAttribute("data-figma")
  const tag = el.tagName.toLowerCase()
  const name = figmaName || getLayerName(el, tag, parsed)

  // Get text content (only direct text, not children)
  let textContent: string | undefined
  for (const node of el.childNodes) {
    if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) {
      textContent = node.textContent.trim()
      break
    }
  }

  const children: CodeSpecNode[] = []
  if (maxDepth > 0) {
    for (const child of el.children) {
      if (!(child instanceof HTMLElement)) continue
      const cs = getComputedStyle(child)
      if (cs.display === "none" || cs.visibility === "hidden") continue
      if (child.hasAttribute("data-spec-overlay") || child.hasAttribute("data-spec-panel")) continue
      children.push(parseElementTree(child, maxDepth - 1))
    }
  }

  return {
    tagName: tag,
    name,
    classes: parsed.classes,
    spec: parsed.figma,
    rect: { width: Math.round(rect.width), height: Math.round(rect.height) },
    textContent,
    children,
  }
}

function getLayerName(el: HTMLElement, tag: string, parsed: CodeSpec): string {
  const ariaLabel = el.getAttribute("aria-label")
  if (ariaLabel) return ariaLabel

  // Use Figma node type vocabulary
  const nodeType = parsed.source.figmaNodeType
  if (nodeType === "RECTANGLE") return "Rectangle"
  if (nodeType === "VECTOR") return "Vector"
  if (nodeType === "TEXT") return "Text"
  return "Frame"
}

// ============================================================
// UTILITY: Format spec for display
// ============================================================

/** Format CodeSpec as readable text for agents */
export function formatSpecForAgent(node: CodeSpecNode, indent = 0): string {
  const pad = "  ".repeat(indent)
  const lines: string[] = []

  const spec = node.spec
  const parts: string[] = [`${pad}${node.name}`]

  if (node.rect.width || node.rect.height) parts.push(`${node.rect.width}x${node.rect.height}`)

  lines.push(parts.join(" "))

  // Show non-empty spec properties
  const specEntries = Object.entries(spec).filter(([, v]) => v !== undefined)
  if (specEntries.length > 0) {
    lines.push(`${pad}  ${specEntries.map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join(", ")}`)
  }

  if (node.textContent) {
    lines.push(`${pad}  text: "${node.textContent.slice(0, 40)}"`)
  }

  for (const child of node.children) {
    lines.push(formatSpecForAgent(child, indent + 1))
  }

  return lines.join("\n")
}

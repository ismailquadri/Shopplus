/**
 * Spec Writer — reverse direction: token → Tailwind class + live preview
 * Converts design decisions back to code
 *
 * DEV-ONLY
 */

import { SPACING_MAP, RADIUS_MAP, TYPO_STYLES } from "./spec-tokens"
import type { SpecNode, SpacingValue, ColorValue } from "./spec-model"

// ============================================================
// TOKEN → TAILWIND CLASS MAPPING
// ============================================================

/** Spacing token → Tailwind numeric suffix (e.g., "md" → "4") */
const SPACING_TW: Record<string, string> = {
  "none": "0", "px": "px", "4xs": "[2px]", "3xs": "1", "2xs": "[6px]",
  "xs": "2", "sm": "3", "md": "4", "lg": "5", "xl": "6",
  "2xl": "8", "3xl": "10", "4xl": "12", "5xl": "14", "6xl": "16",
}

/** Spacing token → pixel value */
const TOKEN_TO_PX: Record<string, number> = {}
for (const [px, token] of Object.entries(SPACING_MAP)) {
  TOKEN_TO_PX[token] = Number(px)
}

/** Radius token → Tailwind suffix */
const RADIUS_TW: Record<string, string> = {
  "none": "none", "xs": "[2px]", "sm": "sm", "md": "md",
  "lg": "lg", "10": "[10px]", "xl": "xl", "2xl": "2xl", "3xl": "3xl", "full": "full",
}

// Padding class generators
type PadSide = "top" | "right" | "bottom" | "left" | "x" | "y" | "all"
const PAD_PREFIX: Record<PadSide, string> = {
  top: "pt", right: "pr", bottom: "pb", left: "pl", x: "px", y: "py", all: "p",
}

export function paddingClass(side: PadSide, token: string): string {
  const tw = SPACING_TW[token]
  if (!tw) return ""
  return `${PAD_PREFIX[side]}-${tw}`
}

export function gapClass(token: string): string {
  if (token === "auto") return "" // ⛔ NO justify-between — use flex-1 wrapper instead
  const tw = SPACING_TW[token]
  return tw ? `gap-${tw}` : ""
}

export function radiusClass(token: string): string {
  const tw = RADIUS_TW[token]
  return tw ? `rounded-${tw}` : ""
}

export function fillClass(token: string): string {
  return `bg-${token}`
}

export function textFillClass(token: string): string {
  return `text-${token}`
}

export function strokeClass(token: string): string {
  return `border-${token}`
}

export function typoClass(figmaStyle: string): string {
  const match = TYPO_STYLES.find(s => s.figmaStyle === figmaStyle)
  return match?.cssClass || ""
}

export function widthClass(mode: "hug" | "fill" | "fixed", value?: number): string {
  if (mode === "fill") return "w-full"
  if (mode === "hug") return "w-auto"
  return value ? `w-[${value}px]` : ""
}

export function heightClass(mode: "hug" | "fill" | "fixed", value?: number): string {
  if (mode === "fill") return "h-full"
  if (mode === "hug") return "h-auto"
  return value ? `h-[${value}px]` : ""
}

export function flowClass(direction: "horizontal" | "vertical"): string {
  return direction === "vertical" ? "flex-col" : "flex-row"
}

export function alignClass(align: string): string {
  const map: Record<string, string> = {
    start: "justify-start", center: "justify-center", end: "justify-end",
    "space-between": "", // ⛔ NO justify-between — use flex-1 wrapper instead
    "space-around": "justify-around",
  }
  return map[align] || ""
}

export function counterAlignClass(align: string): string {
  const map: Record<string, string> = {
    start: "items-start", center: "items-center", end: "items-end",
    stretch: "items-stretch", baseline: "items-baseline",
  }
  return map[align] || ""
}

// ============================================================
// LIVE PREVIEW — apply to DOM instantly via element.style
// ============================================================

export interface PropertyEdit {
  property: string   // "spacing.paddingLeft.token", "visual.fill.token", etc.
  value: any         // new token name or value
}

/** Apply a single property edit to DOM for live preview */
export function applyLiveEdit(el: HTMLElement, edit: PropertyEdit) {
  const { property, value } = edit

  switch (property) {
    // Spacing
    case "spacing.paddingTop":
      el.style.paddingTop = (TOKEN_TO_PX[value] ?? value) + "px"; break
    case "spacing.paddingRight":
      el.style.paddingRight = (TOKEN_TO_PX[value] ?? value) + "px"; break
    case "spacing.paddingBottom":
      el.style.paddingBottom = (TOKEN_TO_PX[value] ?? value) + "px"; break
    case "spacing.paddingLeft":
      el.style.paddingLeft = (TOKEN_TO_PX[value] ?? value) + "px"; break
    case "spacing.paddingX":
      el.style.paddingLeft = el.style.paddingRight = (TOKEN_TO_PX[value] ?? value) + "px"; break
    case "spacing.paddingY":
      el.style.paddingTop = el.style.paddingBottom = (TOKEN_TO_PX[value] ?? value) + "px"; break

    // Gap
    case "layout.gap":
      if (value === "auto") {
        el.style.justifyContent = "space-between"
        el.style.gap = ""
      } else {
        el.style.gap = (TOKEN_TO_PX[value] ?? value) + "px"
        el.style.justifyContent = ""
      }
      break

    // Layout mode
    case "layout.mode":
      if (value === "grid") {
        el.style.display = "grid"
        el.style.flexDirection = ""
        el.style.flexWrap = ""
        // Set default 2-col grid if no columns defined
        if (!el.style.gridTemplateColumns) {
          el.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))"
        }
        // Grid children need minWidth: 0 to prevent overflow
        for (const child of el.children) {
          if (child instanceof HTMLElement) child.style.minWidth = "0"
        }
      } else if (value === "flex") {
        el.style.display = "flex"
        el.style.gridTemplateColumns = ""
        el.style.gridTemplateRows = ""
      } else {
        el.style.display = ""
        el.style.flexDirection = ""
        el.style.flexWrap = ""
        el.style.gridTemplateColumns = ""
        el.style.gridTemplateRows = ""
      }
      break
    case "layout.direction":
      el.style.flexDirection = value === "vertical" ? "column" : "row"; break
    case "layout.primaryAlign":
      el.style.justifyContent = value === "space-between" ? "space-between" : value === "center" ? "center" : value === "end" ? "flex-end" : "flex-start"; break
    case "layout.counterAlign":
      el.style.alignItems = value === "center" ? "center" : value === "end" ? "flex-end" : value === "stretch" ? "stretch" : "flex-start"; break

    // Sizing
    case "sizing.width": {
      const parentDisplay = el.parentElement ? getComputedStyle(el.parentElement).display : ""
      const isInGrid = parentDisplay.includes("grid")
      if (value.mode === "fill") {
        if (isInGrid) {
          // Grid child: auto fills cell, don't set 100% (causes overflow)
          el.style.width = ""
          el.style.minWidth = "0"  // allow shrink within grid cell
          el.style.flexGrow = ""
        } else {
          el.style.width = ""
          el.style.flexGrow = "1"
          el.style.flex = "1 1 0%"
          el.style.minWidth = "0"
        }
      } else if (value.mode === "hug") {
        el.style.width = "auto"
        el.style.flexGrow = "0"
        el.style.flex = ""
        el.style.minWidth = ""
      } else {
        el.style.width = value.value + "px"
        el.style.flexGrow = "0"
        el.style.flex = ""
        el.style.minWidth = ""
      }
      break
    }
    case "sizing.height": {
      const parentDisplayH = el.parentElement ? getComputedStyle(el.parentElement).display : ""
      const isInGridH = parentDisplayH.includes("grid")
      if (value.mode === "fill") {
        if (isInGridH) {
          el.style.height = ""
          el.style.alignSelf = "stretch"
        } else {
          el.style.height = "100%"
        }
      } else if (value.mode === "hug") {
        el.style.height = "auto"
        el.style.alignSelf = ""
      } else {
        el.style.height = value.value + "px"
        el.style.alignSelf = ""
      }
      break
    }

    // Visual
    case "visual.fill":
      el.style.backgroundColor = value ? `var(--color-${value}, var(--${value}))` : ""; break
    case "visual.radius":
      el.style.borderRadius = (RADIUS_PX[value] ?? value) + "px"; break
    case "visual.stroke":
      el.style.borderColor = value ? `var(--color-${value}, var(--${value}))` : ""; break
    case "visual.strokeWeight":
      el.style.borderWidth = value + "px"; break
    case "visual.opacity":
      el.style.opacity = String(value); break
    case "visual.clipsContent":
      el.style.overflow = value ? "hidden" : ""; break

    // Typography
    case "typography.color":
      el.style.color = value ? `var(--color-${value}, var(--${value}))` : ""; break
    case "typography.fontSize":
      el.style.fontSize = value + "px"; break
    case "typography.fontWeight":
      el.style.fontWeight = String(value); break
    case "typography.textAlign":
      el.style.textAlign = value; break
    case "typography.textDecoration":
      el.style.textDecoration = value === "none" ? "" : value; break
    case "typography.textTransform":
      el.style.textTransform = value === "none" ? "" : value; break
    case "typography.truncate":
      if (value) { el.style.overflow = "hidden"; el.style.textOverflow = "ellipsis"; el.style.whiteSpace = "nowrap" }
      else { el.style.overflow = ""; el.style.textOverflow = ""; el.style.whiteSpace = "" }
      break

    // Appearance
    case "visual.blendMode":
      el.style.mixBlendMode = value === "normal" ? "" : value; break
    case "visual.rotation":
      el.style.transform = value === 0 ? "" : `rotate(${value}deg)`; break

    // Stroke extras
    case "visual.strokeAlign":
      /* CSS borders are always "inside" — no live preview for center/outside */ break
    case "visual.strokeDash":
      el.style.borderStyle = value === "dashed" ? "dashed" : "solid"; break
    case "visual.strokeSides": {
      const sides = value === "all" ? ["top", "right", "bottom", "left"] : (value as string).split(",")
      for (const s of ["top", "right", "bottom", "left"]) {
        const prop = `border${s.charAt(0).toUpperCase() + s.slice(1)}Width` as any
        el.style[prop] = sides.includes(s) ? (el.style.borderWidth || "1px") : "0px"
      }
      break
    }

    // Layout extras
    case "layout.wrap":
      el.style.flexWrap = value ? "wrap" : ""; break
    case "layout.gridColumns":
      el.style.gridTemplateColumns = `repeat(${value}, minmax(0, 1fr))`
      // Ensure children don't overflow grid cells
      for (const child of el.children) {
        if (child instanceof HTMLElement) child.style.minWidth = "0"
      }
      break
    case "layout.gridFix":
      // Fix grid overflow: apply minmax(0, 1fr) template + minWidth: 0 on all children
      if (value === "minmax") {
        const colCount = el.style.gridTemplateColumns
          ? (el.style.gridTemplateColumns.match(/\d+fr/g)?.length || 2)
          : (getComputedStyle(el).gridTemplateColumns?.split(/\s+/).length || 2)
        el.style.gridTemplateColumns = `repeat(${colCount}, minmax(0, 1fr))`
        for (const child of el.children) {
          if (child instanceof HTMLElement) {
            child.style.minWidth = "0"
            child.style.overflow = "hidden"
          }
        }
      }
      break
    case "layout.wrapGap":
      el.style.rowGap = (TOKEN_TO_PX[value] ?? value) + "px"; break

    // Margin
    case "margin.paddingTop":
      el.style.marginTop = (TOKEN_TO_PX[value] ?? value) + "px"; break
    case "margin.paddingRight":
      el.style.marginRight = (TOKEN_TO_PX[value] ?? value) + "px"; break
    case "margin.paddingBottom":
      el.style.marginBottom = (TOKEN_TO_PX[value] ?? value) + "px"; break
    case "margin.paddingLeft":
      el.style.marginLeft = (TOKEN_TO_PX[value] ?? value) + "px"; break

    // Fill opacity
    case "visual.fillOpacity":
      el.style.opacity = String(value); break
  }
}

// Radius token → pixel
const RADIUS_PX: Record<string, number> = {}
for (const [px, token] of Object.entries(RADIUS_MAP)) {
  RADIUS_PX[token] = Number(px)
}

/** Remove all inline styles (revert live preview) */
export function clearLiveEdits(el: HTMLElement) {
  el.removeAttribute("style")
}

// ============================================================
// TOKEN OPTION LISTS (for dropdown selectors)
// ============================================================

export const SPACING_OPTIONS = Object.entries(SPACING_MAP)
  .map(([px, token]) => ({ token, px: Number(px), label: `${token} (${px}px)` }))
  .sort((a, b) => a.px - b.px)

export const RADIUS_OPTIONS = Object.entries(RADIUS_MAP)
  .filter(([px]) => Number(px) < 100) // exclude "full" from normal list
  .map(([px, token]) => ({ token, px: Number(px), label: `${token} (${px}px)` }))
  .sort((a, b) => a.px - b.px)
  .concat([{ token: "full", px: 9999, label: "full (9999px)" }])

export const TYPO_OPTIONS = TYPO_STYLES.map(s => ({
  figmaStyle: s.figmaStyle,
  cssClass: s.cssClass,
  label: `${s.figmaStyle} — ${s.familyKey} ${s.fontWeight} ${s.fontSize}/${s.lineHeight}`,
}))

export const COLOR_TOKENS = [
  // Core
  "background", "foreground", "card", "card-foreground",
  // Primary
  "primary", "primary-foreground", "primary-hover", "primary-subtle", "primary-border",
  // Secondary
  "secondary", "secondary-foreground",
  // Muted
  "muted", "muted-foreground",
  // Accent
  "accent", "accent-foreground",
  // Destructive
  "destructive", "destructive-foreground", "destructive-subtle", "destructive-border",
  // Success
  "success", "success-foreground", "success-subtle", "success-border",
  // Warning
  "warning", "warning-foreground", "warning-subtle", "warning-border",
  // Emphasis
  "emphasis", "emphasis-foreground", "emphasis-subtle", "emphasis-border",
  // Border
  "border", "border-subtle", "border-strong",
  // Chart
  "chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "chart-6",
  // Extended
  "surface-raised", "surface-inset", "ghost", "outline",
]

export const ALIGN_OPTIONS = ["start", "center", "end", "space-between"]
export const COUNTER_ALIGN_OPTIONS = ["start", "center", "end", "stretch", "baseline"]
export const SIZING_MODES = ["hug", "fill", "fixed"] as const

// ============================================================
// SAVE HELPERS
// ============================================================

/** Call Vite plugin to save code changes */
export async function saveCodeChanges(filePath: string, replacements: { search: string; replace: string }[]) {
  const res = await fetch("/api/spec-save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "code", filePath, replacements }),
  })
  return res.json()
}

/** Call Vite plugin to save JSON file */
export async function saveJSONFile(filePath: string, content: object) {
  const res = await fetch("/api/spec-save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "json", filePath, content }),
  })
  return res.json()
}

/** Read file content via Vite plugin */
export async function readFileContent(filePath: string): Promise<string> {
  const res = await fetch("/api/spec-read", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ filePath }),
  })
  const data = await res.json()
  return data.content || ""
}

// ============================================================
// CLASS REPLACEMENT — convert edits to source code changes
// ============================================================

/** Map property edit → old Tailwind class pattern → new class */
function editToClassChange(edit: PropertyEdit, el: HTMLElement): { oldPattern: RegExp; newClass: string } | null {
  const { property, value } = edit
  const tw = SPACING_TW

  switch (property) {
    case "spacing.paddingX":
      return { oldPattern: /\bpx-\S+/, newClass: `px-${tw[value] || value}` }
    case "spacing.paddingY":
      return { oldPattern: /\bpy-\S+/, newClass: `py-${tw[value] || value}` }
    case "spacing.paddingTop":
      return { oldPattern: /\bpt-\S+/, newClass: `pt-${tw[value] || value}` }
    case "spacing.paddingRight":
      return { oldPattern: /\bpr-\S+/, newClass: `pr-${tw[value] || value}` }
    case "spacing.paddingBottom":
      return { oldPattern: /\bpb-\S+/, newClass: `pb-${tw[value] || value}` }
    case "spacing.paddingLeft":
      return { oldPattern: /\bpl-\S+/, newClass: `pl-${tw[value] || value}` }
    case "layout.gap":
      if (value === "auto") return { oldPattern: /\bgap-\S+/, newClass: "" } // ⛔ NO justify-between
      return { oldPattern: /\bgap-\S+/, newClass: `gap-${tw[value] || value}` }
    case "layout.direction":
      return { oldPattern: /\bflex-(row|col)\b/, newClass: value === "vertical" ? "flex-col" : "flex-row" }
    case "visual.fill":
      return { oldPattern: /\bbg-\S+/, newClass: value ? `bg-${value}` : "" }
    case "visual.radius":
      return { oldPattern: /\brounded-\S+/, newClass: `rounded-${RADIUS_TW[value] || value}` }
    case "visual.stroke":
      return { oldPattern: /\bborder-(?!t|r|b|l|x|y|spacing)\S+/, newClass: value ? `border-${value}` : "" }
    case "typography.textStyle": {
      // Find the CSS class for the Figma style name
      const style = TYPO_STYLES.find(s => s.figmaStyle === value)
      if (style) return { oldPattern: /\bsp-[\w-]+/, newClass: style.cssClass }
      return null
    }
    case "typography.color":
      return { oldPattern: /\btext-(?!xs|sm|base|lg|xl|2xl|3xl)\S+/, newClass: value ? `text-${value}` : "" }
    case "typography.textAlign":
      return { oldPattern: /\btext-(left|center|right|justify)\b/, newClass: `text-${value}` }
    case "layout.gridColumns":
      return { oldPattern: /\bgrid-cols-\d+/, newClass: `grid-cols-${value}` }
    case "layout.gridFix":
      // This adds min-w-0 to children — handled differently
      return null
    default:
      return null
  }
}

/** Build source code replacements from pending edits + element context */
export function buildCodeReplacements(
  edits: PropertyEdit[],
  el: HTMLElement,
  sourceCode: string,
): { search: string; replace: string }[] {
  const replacements: { search: string; replace: string }[] = []
  const className = el.className?.toString() || ""
  const classTokens = className.split(/\s+/).filter(c => c && c.length > 2 && c.length < 40)

  // ── Strategy 1: Exact className match ──
  // Search for the EXACT className string (or a long substring of it) in source
  if (classTokens.length >= 2) {
    // Try progressively shorter substrings of the className
    const classStr = classTokens.join(" ")
    let found = false

    // Try exact match first, then substrings of decreasing length
    for (let len = classTokens.length; len >= 2 && !found; len--) {
      for (let start = 0; start <= classTokens.length - len && !found; start++) {
        const substr = classTokens.slice(start, start + len).join(" ")
        if (substr.length < 8) continue // too short to be unique

        // Escape special regex chars in the substring
        const escaped = substr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        const pattern = new RegExp(`["'\`]([^"'\`]*${escaped}[^"'\`]*)["'\`]`)
        const m = sourceCode.match(pattern)

        if (m) {
          const fullMatch = m[0]
          let content = m[1]
          const quote = fullMatch[0]

          // Apply edits
          for (const edit of edits) {
            const change = editToClassChange(edit, el)
            if (!change) continue
            if (change.oldPattern.test(content)) {
              content = content.replace(change.oldPattern, change.newClass)
            } else if (change.newClass) {
              content = content.trim() + " " + change.newClass
            }
          }

          if (content !== m[1]) {
            replacements.push({ search: fullMatch, replace: `${quote}${content}${quote}` })
            found = true
          }
        }
      }
    }
  }

  // ── Strategy 2: Inline style / grid / structural pattern replacement ──
  for (const edit of edits) {
    const { property, value } = edit

    // Grid fix: replace repeat(..., 1fr) → repeat(..., minmax(0, 1fr))
    if (property === "layout.gridFix" && value === "minmax") {
      const m = sourceCode.match(/repeat\([^)]*,\s*1fr\s*\)/)
      if (m) {
        replacements.push({
          search: m[0],
          replace: m[0].replace(", 1fr)", ", minmax(0, 1fr))"),
        })
      }
    }

    // Grid columns
    if (property === "layout.gridColumns") {
      const m = sourceCode.match(/repeat\(\s*\d+\s*,/)
      if (m) replacements.push({ search: m[0], replace: `repeat(${value},` })
    }
  }

  // ── Strategy 3: For elements with NO className, find by inline style or nearby text ──
  if (replacements.length === 0 && classTokens.length < 2) {
    // Find element in source by its computed style properties
    const cs = getComputedStyle(el)
    const isGrid = cs.display === 'grid'
    const isFlex = cs.display.includes('flex')

    for (const edit of edits) {
      const change = editToClassChange(edit, el)
      if (!change) continue

      if (isGrid) {
        // For grid elements with inline style, find the line with display: "grid"
        // and match the whole <div ...> tag on that line
        const lines = sourceCode.split('\n')
        const gridLineIdx = lines.findIndex(l => l.includes('display: "grid"') && l.trimStart().startsWith('<div'))
        const gridLine = gridLineIdx >= 0 ? lines[gridLineIdx].trim() : null
        const m = gridLine ? [gridLine] : null
        if (m) {
          // Add className to the div
          const hasClassName = m[0].includes('className')
          if (!hasClassName) {
            replacements.push({
              search: m[0],
              replace: m[0].replace('<div ', `<div className="${change.newClass}" `),
            })
          } else {
            // className already exists — append the new class
            const clsMatch = m[0].match(/className="([^"]*)"/)
            if (clsMatch) {
              const oldCls = clsMatch[1]
              const newCls = change.oldPattern.test(oldCls)
                ? oldCls.replace(change.oldPattern, change.newClass)
                : `${oldCls} ${change.newClass}`
              replacements.push({
                search: clsMatch[0],
                replace: `className="${newCls}"`,
              })
            }
          }
          break
        }
      }

      if (isFlex) {
        // For flex elements, similar approach — find nearby flex pattern
        // This is harder without more context, skip for now
      }
    }
  }

  if (replacements.length === 0) {
    console.warn("[SpecEditor] Could not find matching code. Classes:", classTokens.slice(0, 5).join(" "))
  }

  return replacements
}

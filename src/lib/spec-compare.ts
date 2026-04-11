/**
 * Spec Compare — Diff engine for web code spec vs JSON spec / Figma output
 * Used by Tèo to verify JSON specs match web source (pre-plugin)
 * and Figma output matches web source (post-plugin)
 *
 * DEV-ONLY
 */

import type { FigmaSpecJSON } from "./spec-model"

// ============================================================
// TYPES
// ============================================================

export type DiffStatus = "match" | "mismatch" | "missing-web" | "missing-compare"

export interface SpecDiff {
  property: string
  category: string
  webValue: string | null
  compareValue: string | null
  status: DiffStatus
}

export interface CompareResult {
  diffs: SpecDiff[]
  matchCount: number
  mismatchCount: number
  missingWebCount: number
  missingCompareCount: number
  totalProps: number
  matchPercent: number
}

export type CompareSource = "json" | "figma"

// ============================================================
// PROPERTY CATEGORIES (for grouping in UI)
// ============================================================

const PROP_CATEGORIES: Record<string, string> = {
  layout: "Layout", gap: "Layout", wrap: "Layout", wrapGap: "Layout",
  primaryAlign: "Layout", counterAlign: "Layout", gridColumns: "Layout",
  paddingX: "Spacing", paddingY: "Spacing",
  width: "Sizing", height: "Sizing", fillWidth: "Sizing", fillHeight: "Sizing",
  widthMode: "Sizing", heightMode: "Sizing", minWidth: "Sizing", maxWidth: "Sizing",
  minHeight: "Sizing", maxHeight: "Sizing",
  fill: "Fill", stroke: "Stroke", strokeWeight: "Stroke", strokeSides: "Stroke",
  radius: "Radius",
  effectStyleName: "Effects", focusRing: "Effects",
  textStyle: "Typography", textFill: "Typography", textAlign: "Typography", truncate: "Typography",
  opacity: "Appearance", clipsContent: "Appearance",
  position: "Position", x: "Position", y: "Position",
}

// ============================================================
// NORMALIZATION (handle equivalent values)
// ============================================================

function normalizeValue(key: string, val: unknown): string | null {
  if (val === undefined || val === null) return null
  if (typeof val === "boolean") return val ? "true" : "false"
  if (typeof val === "number") return String(val)
  const str = String(val).trim().toLowerCase()
  if (str === "" || str === "undefined" || str === "null") return null

  // Normalize spacing tokens: both "8" and "xs" should match
  if (["gap", "paddingX", "paddingY", "wrapGap"].includes(key)) {
    // Number strings → try matching token
    if (/^\d+$/.test(str)) {
      const px = parseInt(str)
      const tokenMap: Record<number, string> = {
        0: "none", 2: "4xs", 4: "3xs", 6: "2xs", 8: "xs",
        12: "sm", 16: "md", 20: "lg", 24: "xl", 32: "2xl",
        40: "3xl", 48: "4xl", 56: "5xl", 64: "6xl",
      }
      return tokenMap[px] || str
    }
  }

  return str
}

// ============================================================
// DIFF ENGINE
// ============================================================

/** Compare all properties between web spec and compare spec */
export function diffSpecs(webSpec: FigmaSpecJSON, compareSpec: FigmaSpecJSON): CompareResult {
  const allKeys = new Set<string>([
    ...Object.keys(webSpec),
    ...Object.keys(compareSpec),
  ])

  // Skip internal/meta keys
  const skipKeys = new Set(["rotation", "blendMode", "textAlignVertical", "textDecoration", "textTransform", "paragraphSpacing", "strokeAlign", "strokeDash", "constraints"])

  const diffs: SpecDiff[] = []
  let matchCount = 0, mismatchCount = 0, missingWebCount = 0, missingCompareCount = 0

  for (const key of allKeys) {
    if (skipKeys.has(key)) continue

    const webVal = normalizeValue(key, (webSpec as any)[key])
    const compareVal = normalizeValue(key, (compareSpec as any)[key])

    let status: DiffStatus
    if (webVal === null && compareVal === null) continue // both absent = skip
    if (webVal === null) { status = "missing-web"; missingWebCount++ }
    else if (compareVal === null) { status = "missing-compare"; missingCompareCount++ }
    else if (webVal === compareVal) { status = "match"; matchCount++ }
    else { status = "mismatch"; mismatchCount++ }

    diffs.push({
      property: key,
      category: PROP_CATEGORIES[key] || "Other",
      webValue: webVal,
      compareValue: compareVal,
      status,
    })
  }

  // Sort: mismatches first, then missing, then matches
  const statusOrder: Record<DiffStatus, number> = { mismatch: 0, "missing-web": 1, "missing-compare": 2, match: 3 }
  diffs.sort((a, b) => statusOrder[a.status] - statusOrder[b.status])

  const totalProps = matchCount + mismatchCount + missingWebCount + missingCompareCount
  return {
    diffs,
    matchCount,
    mismatchCount,
    missingWebCount,
    missingCompareCount,
    totalProps,
    matchPercent: totalProps > 0 ? Math.round((matchCount / totalProps) * 100) : 100,
  }
}

// ============================================================
// THREE-WAY DIFF: Web vs JSON vs Figma
// ============================================================

export type ThreeWayStatus = "all-match" | "web-json-match" | "web-figma-match" | "json-figma-match" | "all-diff"

export interface ThreeWayDiff {
  property: string
  category: string
  webValue: string | null
  jsonValue: string | null
  figmaValue: string | null
  status: ThreeWayStatus
}

export interface ThreeWayResult {
  diffs: ThreeWayDiff[]
  allMatchCount: number
  totalProps: number
  matchPercent: number
}

/** Compare three specs: web code vs JSON spec vs Figma actual output */
export function diffSpecsThreeWay(
  webSpec: FigmaSpecJSON,
  jsonSpec: FigmaSpecJSON | null,
  figmaSpec: FigmaSpecJSON | null,
): ThreeWayResult {
  const allKeys = new Set<string>()
  for (const s of [webSpec, jsonSpec, figmaSpec]) {
    if (s) Object.keys(s).forEach(k => allKeys.add(k))
  }

  const skipKeys = new Set(["rotation", "blendMode", "textAlignVertical", "textDecoration", "textTransform", "paragraphSpacing", "strokeAlign", "strokeDash", "constraints"])
  const diffs: ThreeWayDiff[] = []
  let allMatchCount = 0

  for (const key of allKeys) {
    if (skipKeys.has(key)) continue

    const wv = normalizeValue(key, (webSpec as any)[key])
    const jv = jsonSpec ? normalizeValue(key, (jsonSpec as any)[key]) : null
    const fv = figmaSpec ? normalizeValue(key, (figmaSpec as any)[key]) : null

    // Skip if all absent
    if (wv === null && jv === null && fv === null) continue

    let status: ThreeWayStatus
    if (wv === jv && wv === fv) { status = "all-match"; allMatchCount++ }
    else if (wv === jv && wv !== fv) status = "web-json-match"
    else if (wv === fv && wv !== jv) status = "web-figma-match"
    else if (jv === fv && jv !== wv) status = "json-figma-match"
    else status = "all-diff"

    diffs.push({
      property: key,
      category: PROP_CATEGORIES[key] || "Other",
      webValue: wv,
      jsonValue: jv,
      figmaValue: fv,
      status,
    })
  }

  // Sort: all-diff first, then partial matches, then all-match
  const statusOrder: Record<ThreeWayStatus, number> = { "all-diff": 0, "web-json-match": 1, "web-figma-match": 1, "json-figma-match": 1, "all-match": 2 }
  diffs.sort((a, b) => statusOrder[a.status] - statusOrder[b.status])

  const totalProps = diffs.length
  return { diffs, allMatchCount, totalProps, matchPercent: totalProps > 0 ? Math.round((allMatchCount / totalProps) * 100) : 100 }
}

/** Export diff as markdown report */
export function diffToMarkdown(result: CompareResult | ThreeWayResult, title = "Compare Report"): string {
  const lines: string[] = [`# ${title}`, "", `Match: ${result.matchPercent}%`, ""]

  if ("diffs" in result && result.diffs.length > 0) {
    const first = result.diffs[0]
    const isThreeWay = "figmaValue" in first

    if (isThreeWay) {
      lines.push("| Property | Web | JSON | Figma | Status |")
      lines.push("|----------|-----|------|-------|--------|")
      for (const d of result.diffs as ThreeWayDiff[]) {
        lines.push(`| ${d.property} | ${d.webValue ?? "—"} | ${d.jsonValue ?? "—"} | ${d.figmaValue ?? "—"} | ${d.status} |`)
      }
    } else {
      lines.push("| Property | Web | JSON | Status |")
      lines.push("|----------|-----|------|--------|")
      for (const d of result.diffs as SpecDiff[]) {
        lines.push(`| ${d.property} | ${d.webValue ?? "—"} | ${d.compareValue ?? "—"} | ${d.status} |`)
      }
    }
  }

  return lines.join("\n")
}

// ============================================================
// JSON SPEC LOADER (via Vite dev server)
// ============================================================

/** Cached spec list from server */
let _specListCache: { name: string; path: string }[] | null = null

/** List all available JSON spec files */
export async function listJSONSpecs(): Promise<{ name: string; path: string }[]> {
  if (_specListCache) return _specListCache
  try {
    const res = await fetch("/api/spec-list")
    if (!res.ok) return []
    const data = await res.json()
    _specListCache = data.specs || []
    return _specListCache!
  } catch {
    return []
  }
}

/** Invalidate spec list cache */
export function clearSpecListCache() {
  _specListCache = null
}

/** Load a JSON spec file by component name. Returns base properties as FigmaSpecJSON */
export async function loadJSONSpec(componentName: string): Promise<{ base: FigmaSpecJSON; raw: any } | null> {
  try {
    const res = await fetch("/api/spec-load?" + new URLSearchParams({ name: componentName }))
    if (!res.ok) return null
    const data = await res.json()
    if (!data.spec) return null

    // Extract base properties from component spec
    const spec = data.spec
    const base = spec.base || {}
    const figma: FigmaSpecJSON = {}

    // Map base properties to FigmaSpecJSON format
    if (base.layout) figma.layout = base.layout
    if (base.gap) figma.gap = base.gap
    if (base.wrap) figma.wrap = base.wrap
    if (base.wrapGap) figma.wrapGap = base.wrapGap
    if (base.primaryAlign) figma.primaryAlign = base.primaryAlign
    if (base.counterAlign) figma.counterAlign = base.counterAlign
    if (base.gridColumns) figma.gridColumns = base.gridColumns
    if (base.paddingX !== undefined) figma.paddingX = String(base.paddingX)
    if (base.paddingY !== undefined) figma.paddingY = String(base.paddingY)
    if (base.width) figma.width = base.width
    if (base.height) figma.height = base.height
    if (base.fillWidth) figma.fillWidth = base.fillWidth
    if (base.fillHeight) figma.fillHeight = base.fillHeight
    if (base.widthMode) figma.widthMode = base.widthMode
    if (base.heightMode) figma.heightMode = base.heightMode
    if (base.minWidth) figma.minWidth = base.minWidth
    if (base.maxWidth) figma.maxWidth = base.maxWidth
    if (base.fill) figma.fill = base.fill
    if (base.stroke) figma.stroke = base.stroke
    if (base.strokeWeight) figma.strokeWeight = base.strokeWeight
    if (base.strokeSides) figma.strokeSides = base.strokeSides
    if (base.radius) figma.radius = base.radius
    if (base.effectStyleName) figma.effectStyleName = base.effectStyleName
    if (base.focusRing) figma.focusRing = base.focusRing
    if (base.textStyle) figma.textStyle = base.textStyle
    if (base.textFill) figma.textFill = base.textFill
    if (base.textAlign) figma.textAlign = base.textAlign
    if (base.truncate) figma.truncate = base.truncate
    if (base.opacity !== undefined) figma.opacity = base.opacity
    if (base.clipsContent) figma.clipsContent = base.clipsContent
    if (base.position) figma.position = base.position

    return { base: figma, raw: spec }
  } catch {
    return null
  }
}

/** Find best matching JSON spec for a component name (fuzzy) */
export async function findMatchingSpec(componentName: string): Promise<string | null> {
  const specs = await listJSONSpecs()
  const lower = componentName.toLowerCase().replace(/\s+/g, "-")

  // Exact match
  const exact = specs.find(s => s.name.toLowerCase() === lower)
  if (exact) return exact.name

  // Partial match
  const partial = specs.find(s => s.name.toLowerCase().includes(lower) || lower.includes(s.name.toLowerCase()))
  if (partial) return partial.name

  return null
}

/**
 * Figma Node Fetch — Fetch Figma node properties via Vite proxy endpoint
 * Maps Figma REST API node data → FigmaSpecJSON for comparison
 *
 * DEV-ONLY
 */

import type { FigmaSpecJSON } from "./spec-model"
import { SPACING_MAP } from "./spec-tokens"

// ============================================================
// TYPES
// ============================================================

export interface FigmaNodeData {
  id: string
  name: string
  type: string
  width: number
  height: number
  // Layout
  layoutMode?: "HORIZONTAL" | "VERTICAL" | "NONE"
  itemSpacing?: number
  counterAxisSpacing?: number
  primaryAxisAlignItems?: string
  counterAxisAlignItems?: string
  layoutWrap?: string
  // Sizing
  layoutSizingHorizontal?: "FILL" | "HUG" | "FIXED"
  layoutSizingVertical?: "FILL" | "HUG" | "FIXED"
  // Padding
  paddingLeft?: number
  paddingRight?: number
  paddingTop?: number
  paddingBottom?: number
  // Visual
  fills?: any[]
  strokes?: any[]
  strokeWeight?: number
  cornerRadius?: number
  // Typography
  fontSize?: number
  fontWeight?: number
  lineHeightPx?: number
  fontName?: { family: string; style: string }
  textAlignHorizontal?: string
  // Effects
  effects?: any[]
  // Clip
  clipsContent?: boolean
  opacity?: number
}

export interface FigmaFetchResult {
  success: boolean
  data?: FigmaSpecJSON
  raw?: FigmaNodeData
  error?: string
}

// ============================================================
// CACHE
// ============================================================

const _cache = new Map<string, { data: FigmaFetchResult; time: number }>()
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

// ============================================================
// REVERSE SPACING MAP
// ============================================================

const PX_TO_SPACING: Record<number, string> = {}
for (const [px, token] of Object.entries(SPACING_MAP)) {
  PX_TO_SPACING[Number(px)] = token
}

function pxToSpacingToken(px: number): string {
  const rounded = Math.round(px)
  return PX_TO_SPACING[rounded] || String(rounded)
}

// ============================================================
// FIGMA NODE → FIGMA SPEC JSON
// ============================================================

function mapNodeToSpec(node: FigmaNodeData): FigmaSpecJSON {
  const spec: FigmaSpecJSON = {}

  // Layout
  if (node.layoutMode === "HORIZONTAL") spec.layout = "horizontal"
  else if (node.layoutMode === "VERTICAL") spec.layout = "vertical"

  if (node.itemSpacing !== undefined && node.itemSpacing > 0) {
    spec.gap = pxToSpacingToken(node.itemSpacing)
  }
  if (node.counterAxisSpacing !== undefined && node.counterAxisSpacing > 0) {
    spec.wrapGap = pxToSpacingToken(node.counterAxisSpacing)
  }
  if (node.layoutWrap === "WRAP") spec.wrap = true

  // Alignment
  if (node.primaryAxisAlignItems) {
    const map: Record<string, string> = { MIN: "start", CENTER: "center", MAX: "end", SPACE_BETWEEN: "auto" }
    const val = map[node.primaryAxisAlignItems]
    if (val === "auto") spec.gap = "auto"
    else if (val) spec.primaryAlign = val
  }
  if (node.counterAxisAlignItems) {
    const map: Record<string, string> = { MIN: "start", CENTER: "center", MAX: "end", STRETCH: "stretch", BASELINE: "baseline" }
    if (map[node.counterAxisAlignItems]) spec.counterAlign = map[node.counterAxisAlignItems]
  }

  // Padding
  const px = node.paddingLeft ?? 0
  const pr = node.paddingRight ?? 0
  const pt = node.paddingTop ?? 0
  const pb = node.paddingBottom ?? 0
  if (px > 0 || pr > 0) spec.paddingX = pxToSpacingToken(Math.max(px, pr))
  if (pt > 0 || pb > 0) spec.paddingY = pxToSpacingToken(Math.max(pt, pb))

  // Sizing
  if (node.layoutSizingHorizontal === "FILL") spec.fillWidth = true
  else if (node.layoutSizingHorizontal === "HUG") spec.widthMode = "hug"
  else if (node.width) { spec.width = Math.round(node.width); spec.widthMode = "fixed" }

  if (node.layoutSizingVertical === "FILL") spec.fillHeight = true
  else if (node.layoutSizingVertical === "HUG") spec.heightMode = "hug"
  else if (node.height) { spec.height = Math.round(node.height); spec.heightMode = "fixed" }

  // Radius
  if (node.cornerRadius !== undefined && node.cornerRadius > 0) {
    const radiusMap: Record<number, string> = { 2: "xs", 4: "sm", 6: "md", 8: "lg", 10: "10", 12: "xl", 16: "2xl", 24: "3xl" }
    spec.radius = radiusMap[Math.round(node.cornerRadius)] || String(Math.round(node.cornerRadius))
    if (node.cornerRadius >= 100) spec.radius = "full"
  }

  // Stroke
  if (node.strokes && node.strokes.length > 0 && node.strokeWeight) {
    spec.strokeWeight = node.strokeWeight
    spec.stroke = "border"
  }

  // Typography
  if (node.fontSize) {
    spec.textFill = "foreground"
    if (node.textAlignHorizontal) {
      const map: Record<string, string> = { LEFT: "left", CENTER: "center", RIGHT: "right", JUSTIFIED: "justify" }
      if (map[node.textAlignHorizontal]) spec.textAlign = map[node.textAlignHorizontal]
    }
  }

  // Appearance
  if (node.clipsContent) spec.clipsContent = true
  if (node.opacity !== undefined && node.opacity < 1) spec.opacity = node.opacity

  return spec
}

// ============================================================
// FETCH FROM VITE PROXY
// ============================================================

export async function fetchFigmaNode(fileKey: string, nodeId: string): Promise<FigmaFetchResult> {
  const cacheKey = `${fileKey}:${nodeId}`
  const cached = _cache.get(cacheKey)
  if (cached && Date.now() - cached.time < CACHE_TTL) return cached.data

  try {
    const res = await fetch(`/api/figma-node?${new URLSearchParams({ fileKey, nodeId })}`)
    if (!res.ok) {
      const text = await res.text()
      return { success: false, error: `Figma API error: ${res.status} ${text}` }
    }
    const json = await res.json()
    if (!json.node) return { success: false, error: "No node data returned" }

    const nodeData = json.node as FigmaNodeData
    const spec = mapNodeToSpec(nodeData)
    const result: FigmaFetchResult = { success: true, data: spec, raw: nodeData }
    _cache.set(cacheKey, { data: result, time: Date.now() })
    return result
  } catch (e: any) {
    return { success: false, error: e.message || "Failed to fetch Figma node" }
  }
}

// ============================================================
// HELPERS
// ============================================================

/** Extract fileKey and nodeId from a Figma URL */
export function parseFigmaUrl(url: string): { fileKey: string; nodeId: string } | null {
  // https://figma.com/design/:fileKey/:name?node-id=123-456
  const m = url.match(/figma\.com\/(?:design|file)\/([^/]+)/)
  if (!m) return null
  const fileKey = m[1]
  const nodeMatch = url.match(/node-id=([\d-]+)/)
  if (!nodeMatch) return null
  const nodeId = nodeMatch[1].replace(/-/g, ":")
  return { fileKey, nodeId }
}

/** Try to extract Figma context from DOM element attributes */
export function extractFigmaContext(el: HTMLElement): { fileKey: string; nodeId: string } | null {
  // Check data-figma-url attribute
  const url = el.getAttribute("data-figma-url") || el.closest("[data-figma-url]")?.getAttribute("data-figma-url")
  if (url) return parseFigmaUrl(url)

  // Check data-figma-file + data-figma-node
  const file = el.getAttribute("data-figma-file") || el.closest("[data-figma-file]")?.getAttribute("data-figma-file")
  const node = el.getAttribute("data-figma-node") || el.closest("[data-figma-node]")?.getAttribute("data-figma-node")
  if (file && node) return { fileKey: file, nodeId: node }

  return null
}

/** Clear fetch cache */
export function clearFigmaCache() {
  _cache.clear()
}

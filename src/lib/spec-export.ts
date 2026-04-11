/**
 * Spec Export — Agent API for Spec Inspector
 * Auto-scans all [data-figma] elements, exposes callable API on window.__specInspector
 * Agents (Thuận/Tèo/Tủn) call via Playwright or browser console
 *
 * DEV-ONLY
 */

import type { FigmaSpecJSON } from "./spec-model"
import { parseElementSpec, parseElementTree, formatSpecForAgent, type CodeSpec, type CodeSpecNode } from "./spec-from-code"
import { diffSpecs, diffSpecsThreeWay, loadJSONSpec, findMatchingSpec, diffToMarkdown, type CompareResult, type ThreeWayResult } from "./spec-compare"
import { fetchFigmaNode, parseFigmaUrl } from "./spec-figma-fetch"
import { resetColorMap } from "./spec-tokens"

// ============================================================
// TYPES
// ============================================================

export interface ComponentSpec {
  name: string
  element: HTMLElement
  codeSpec: CodeSpec
  figmaJSON: FigmaSpecJSON
  tree: CodeSpecNode
  rect: { width: number; height: number }
}

export interface SpecInspectorAPI {
  /** Scanned components (auto-populated on page load) */
  components: Record<string, ComponentSpec>
  /** Whether initial scan is complete */
  ready: boolean
  /** ISO timestamp of last scan */
  scannedAt: string
  /** Number of components found */
  count: number

  /** Inspect a single element by CSS selector → CodeSpec */
  inspect: (selector: string) => CodeSpec | null
  /** Scan all [data-figma] elements (or custom selector) → ComponentSpec[] */
  inspectAll: (selector?: string) => ComponentSpec[]
  /** Compare web spec vs JSON spec file for a component */
  compare: (componentName: string) => Promise<CompareResult | null>
  /** Three-way compare: web vs JSON vs Figma output */
  compareThreeWay: (componentName: string, figmaUrl?: string) => Promise<ThreeWayResult | null>
  /** Get full element tree by selector */
  tree: (selector: string, depth?: number) => CodeSpecNode | null
  /** Export component spec as markdown */
  toMarkdown: (componentName: string) => string
  /** Re-scan all components (call after DOM changes) */
  rescan: () => void
}

declare global {
  interface Window {
    __specInspector?: SpecInspectorAPI
    /** @deprecated Use __specInspector instead */
    __SPEC_DATA__?: Record<string, any>
  }
}

// ============================================================
// API IMPLEMENTATION
// ============================================================

function inspect(selector: string): CodeSpec | null {
  const el = document.querySelector<HTMLElement>(selector)
  if (!el) return null
  return parseElementSpec(el)
}

function inspectAll(selector = "[data-figma]"): ComponentSpec[] {
  const elements = document.querySelectorAll<HTMLElement>(selector)
  const results: ComponentSpec[] = []
  for (const el of elements) {
    const name = el.getAttribute("data-figma") || el.tagName.toLowerCase()
    const spec = parseElementSpec(el)
    const tree = parseElementTree(el, 6)
    const rect = el.getBoundingClientRect()
    results.push({
      name,
      element: el,
      codeSpec: spec,
      figmaJSON: spec.figma,
      tree,
      rect: { width: Math.round(rect.width), height: Math.round(rect.height) },
    })
  }
  return results
}

async function compare(componentName: string): Promise<CompareResult | null> {
  // Find the component in scanned results
  const api = window.__specInspector
  if (!api) return null
  const comp = api.components[componentName]
  if (!comp) return null

  // Load matching JSON spec
  const specName = await findMatchingSpec(componentName)
  if (!specName) return null
  const loaded = await loadJSONSpec(specName)
  if (!loaded) return null

  return diffSpecs(comp.figmaJSON, loaded.base)
}

async function compareThreeWay(componentName: string, figmaUrl?: string): Promise<ThreeWayResult | null> {
  const api = window.__specInspector
  if (!api) return null
  const comp = api.components[componentName]
  if (!comp) return null

  // Load JSON spec
  const specName = await findMatchingSpec(componentName)
  const jsonSpec = specName ? await loadJSONSpec(specName) : null

  // Fetch Figma node (if URL provided)
  let figmaSpec: FigmaSpecJSON | null = null
  if (figmaUrl) {
    const parsed = parseFigmaUrl(figmaUrl)
    if (parsed) {
      const result = await fetchFigmaNode(parsed.fileKey, parsed.nodeId)
      if (result.success && result.data) figmaSpec = result.data
    }
  }

  return diffSpecsThreeWay(comp.figmaJSON, jsonSpec?.base ?? null, figmaSpec)
}

function getTree(selector: string, depth = 6): CodeSpecNode | null {
  const el = document.querySelector<HTMLElement>(selector)
  if (!el) return null
  return parseElementTree(el, depth)
}

function toMarkdown(componentName: string): string {
  const api = window.__specInspector
  if (!api) return ""
  const comp = api.components[componentName]
  if (!comp) return `# ${componentName}\nNot found in scanned components.`
  return `# ${componentName}\n\n${formatSpecForAgent(comp.tree)}`
}

// ============================================================
// SCAN + EXPOSE
// ============================================================

/** Scan all [data-figma] components and populate window.__specInspector */
export function scanAndExpose(): void {
  const all = inspectAll("[data-figma]")
  const components: Record<string, ComponentSpec> = {}
  for (const comp of all) {
    components[comp.name] = comp
  }

  const api: SpecInspectorAPI = {
    components,
    ready: true,
    scannedAt: new Date().toISOString(),
    count: all.length,
    inspect,
    inspectAll,
    compare,
    compareThreeWay,
    tree: getTree,
    toMarkdown,
    rescan: scanAndExpose,
  }

  window.__specInspector = api

  // Backward compat
  window.__SPEC_DATA__ = {}
  for (const comp of all) {
    window.__SPEC_DATA__[comp.name] = {
      timestamp: api.scannedAt,
      componentName: comp.name,
      codeSpec: comp.codeSpec,
      figmaJSON: comp.figmaJSON,
      tree: comp.tree,
    }
  }
}

/** Reset color map and rescan (call on theme change) */
export function rescanOnThemeChange(): void {
  resetColorMap()
  scanAndExpose()
}

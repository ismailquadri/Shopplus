/**
 * Spec Inspector — Auto-scan provider (agent-only, no UI)
 * Scans all [data-figma] elements on DS page → exposes window.__specInspector API
 * Agents call via Playwright or browser console
 *
 * DEV-ONLY
 */

import { useEffect, type ReactNode } from "react"
import { scanAndExpose, rescanOnThemeChange } from "@/lib/spec-export"

/**
 * Wrap DS page with this provider to auto-scan components.
 * No visual UI — purely data layer for agents.
 */
export function SpecInspectorProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Scan after render complete (double rAF ensures DOM is painted)
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scanAndExpose()
      })
    })

    // Re-scan on theme change (dark/light toggle)
    const observer = new MutationObserver(() => {
      rescanOnThemeChange()
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => {
      cancelAnimationFrame(id)
      observer.disconnect()
    }
  }, [])

  return <>{children}</>
}

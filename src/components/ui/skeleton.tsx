import * as React from "react"

import { cn } from "@/lib/utils"
import { figma } from "@/lib/figma-dev"

/**
 * SprouX Skeleton
 *
 * Figma: [SprouX - DS] Foundation & Component
 *
 * Loading placeholder with shimmer animation.
 *
 * `textStyle` prop creates a skeleton matching a text style's line-height:
 * outer frame = lineHeight (with 2px padding top/bottom),
 * inner bar = lineHeight - 4px.
 *
 * Without `textStyle`, renders as a single flat skeleton bar (set width/height via className).
 */

type SkeletonTextStyle =
  | "sp-micro-2xs"   // lh=8
  | "sp-micro-sm" | "sp-micro-xs"  // lh=10
  | "sp-overline" | "sp-micro"     // lh=12
  | "sp-data-xs" | "sp-detail"     // lh=14
  | "sp-caption" | "sp-label" | "sp-label-uppercase" | "sp-mini" | "sp-data-sm" // lh=16
  | "sp-body" | "sp-body-medium" | "sp-body-semibold" | "sp-body-sm" | "sp-data" | "sp-h5" | "sp-order-id" | "sp-code" // lh=20
  | "sp-h4" | "sp-body-lg" | "sp-kpi-sm"  // lh=24
  | "sp-h3" | "sp-kpi-md"  // lh=28
  | "sp-h2"          // lh=32
  | "sp-kpi-lg"      // lh=36
  | "sp-h1"          // lh=40
  | "sp-kpi-hero"    // lh=48

const TEXT_STYLE_LH: Record<string, number> = {
  "sp-micro-2xs": 8, "sp-micro-sm": 10, "sp-micro-xs": 10,
  "sp-overline": 12, "sp-micro": 12,
  "sp-data-xs": 14, "sp-detail": 14,
  "sp-caption": 16, "sp-label": 16, "sp-label-uppercase": 16, "sp-mini": 16, "sp-data-sm": 16,
  "sp-body": 20, "sp-body-medium": 20, "sp-body-semibold": 20, "sp-body-sm": 20, "sp-data": 20, "sp-h5": 20, "sp-order-id": 20, "sp-code": 20,
  "sp-h4": 24, "sp-body-lg": 24, "sp-kpi-sm": 24,
  "sp-h3": 28, "sp-kpi-md": 28,
  "sp-h2": 32,
  "sp-kpi-lg": 36,
  "sp-h1": 40,
  "sp-kpi-hero": 48,
}

const TEXT_STYLE_FIGMA: Record<string, string> = {
  "sp-kpi-hero": "SP/KPI Hero", "sp-h1": "SP/H1", "sp-kpi-lg": "SP/KPI LG",
  "sp-h2": "SP/H2", "sp-h3": "SP/H3", "sp-kpi-md": "SP/KPI MD",
  "sp-h4": "SP/H4", "sp-body-lg": "SP/Body LG", "sp-kpi-sm": "SP/KPI SM",
  "sp-h5": "SP/H5", "sp-body": "SP/Body", "sp-body-medium": "SP/Body Medium", "sp-body-semibold": "SP/Body Semibold", "sp-body-sm": "SP/Body", "sp-data": "SP/Data", "sp-order-id": "SP/Order ID", "sp-code": "SP/Body",
  "sp-label": "SP/Label", "sp-label-uppercase": "SP/Label Uppercase", "sp-caption": "SP/Caption", "sp-mini": "SP/Caption", "sp-data-sm": "SP/Data SM",
  "sp-data-xs": "SP/Data XS", "sp-detail": "SP/Data XS",
  "sp-overline": "SP/Overline", "sp-micro": "SP/Overline",
  "sp-micro-sm": "SP/Overline", "sp-micro-xs": "SP/Overline", "sp-micro-2xs": "SP/Overline",
}

function Skeleton({
  className,
  textStyle,
  ...props
}: React.ComponentProps<"div"> & { textStyle?: SkeletonTextStyle }) {
  if (textStyle) {
    const lh = TEXT_STYLE_LH[textStyle] || 20
    const pad = lh >= 36 ? 6 : lh >= 28 ? 4 : 2
    const barH = lh - pad * 2
    const figmaStyle = TEXT_STYLE_FIGMA[textStyle] || "SP/Body"
    return (
      <div
        data-slot="skeleton"
        {...figma("Skeleton", { Style: figmaStyle })}
        className={cn("flex items-center", className)}
        style={{ height: lh, paddingTop: pad, paddingBottom: pad }}
        {...props}
      >
        <div className="animate-pulse rounded-sm bg-muted w-full" style={{ height: barH }} />
      </div>
    )
  }

  return (
    <div
      data-slot="skeleton"
      {...figma("Skeleton", { Shape: "Text" })}
      className={cn("animate-pulse rounded-lg bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton, type SkeletonTextStyle }

import * as React from "react"

import { cn } from "@/lib/utils"
import { figma } from "@/lib/figma-dev"

/**
 * SprouX Card
 *
 * Figma: [SprouX - DS] Foundation & Component
 *
 * Content container — pure parent, content is free-form children or swappable Slot.
 *
 * size="none"  — p-0 overflow-hidden, for table cards (content spans full width)
 * (no size)    — p-md (16px) default container
 * size="md"    — p-xl (24px) dashboard cards
 * size="lg"    — p-2xl (32px) feature cards
 */
type CardSize = "none" | "md" | "lg"

function Card({
  className,
  size,
  ...props
}: React.ComponentProps<"div"> & { size?: CardSize }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      {...figma("Card", {
        Size: size === "lg" ? "Large" : size === "md" ? "Medium" : size === "none" ? "None" : "Default",
      })}
      className={cn(
        "rounded-2xl border border-border bg-card text-card-foreground dark:border-border-subtle",
        size === "none" && "p-0 overflow-hidden",
        !size && "p-md",
        size === "md" && "p-xl",
        size === "lg" && "p-2xl",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex flex-col gap-2xs p-md", className)}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("sp-h4 text-foreground", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("typo-paragraph-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("p-md pt-0", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center p-md pt-0", className)}
      {...props}
    />
  )
}

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }

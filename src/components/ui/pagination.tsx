import * as React from "react"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

import { cn } from "@/lib/utils"
import { figma } from "@/lib/figma-dev"
import { buttonVariants, type ButtonProps } from "@/components/ui/button"

/**
 * SprouX Pagination
 *
 * Figma: [SprouX - DS] Foundation & Component
 *
 * Page navigation controls.
 */
function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="pagination"
      role="navigation"
      aria-label="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  items,
  ...props
}: React.ComponentProps<"ul"> & { items?: number }) {
  const childCount = items || React.Children.count(props.children)
  const clampedCount = Math.max(3, Math.min(7, childCount))

  return (
    <ul
      data-slot="pagination-content"
      {...figma("Pagination", {
        Items: String(clampedCount),
      })}
      className={cn("flex flex-row items-center gap-1", className)}
      {...props}
    />
  )
}

function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}

type PaginationLinkProps = {
  isActive?: boolean
} & Pick<ButtonProps, "size"> &
  React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive,
  size = "icon",
  ...props
}: PaginationLinkProps) {
  return (
    <a
      data-slot="pagination-link"
      aria-current={isActive ? "page" : undefined}
      className={cn(
        buttonVariants({
          variant: isActive ? "outline" : "ghost",
          size,
        }),
        className
      )}
      {...figma("Pagination Item", { Type: "Page", State: "Default", Active: isActive ? "Yes" : "No" })}
      {...props}
    />
  )
}

function PaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      data-slot="pagination-previous"
      aria-label="Go to previous page"
      size="default"
      className={cn("gap-1 pl-2.5", className)}
      {...figma("Pagination Item", { Type: "Previous", State: "Default", Active: "No" })}
      {...props}
    >
      <ChevronLeft className="size-md" />
      <span>Previous</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      data-slot="pagination-next"
      aria-label="Go to next page"
      size="default"
      className={cn("gap-1 pr-2.5", className)}
      {...figma("Pagination Item", { Type: "Next", State: "Default", Active: "No" })}
      {...props}
    >
      <span>Next</span>
      <ChevronRight className="size-md" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="pagination-ellipsis"
      aria-hidden
      className={cn("flex size-9 items-center justify-center", className)}
      {...figma("Pagination Item", { Type: "Ellipsis", State: "Default", Active: "No" })}
      {...props}
    >
      <MoreHorizontal className="size-md" />
      <span className="sr-only">More pages</span>
    </span>
  )
}

function PaginationSkeleton({ items = 5, className }: { items?: number; className?: string }) {
  const clampedCount = Math.max(3, Math.min(7, items))
  return (
    <nav data-slot="pagination" className={cn("flex justify-center", className)}>
      <div {...figma("Pagination", { Items: String(clampedCount), Type: "Skeleton" })} className="flex flex-row items-center gap-1">
        {Array.from({ length: items }).map((_, i) => (
          <div key={i} className="size-9 rounded-lg bg-muted animate-pulse" />
        ))}
      </div>
    </nav>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  PaginationSkeleton,
}

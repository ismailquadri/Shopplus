import * as React from "react"
import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { figma } from "@/lib/figma-dev"

/**
 * SprouX SearchBox
 *
 * Search input with Search icon (left), optional ⌘K shortcut badge (right),
 * and clear button when filled.
 *
 * variant="pill" (default) — rounded-full, bg-muted. Header search bar pattern.
 * variant="square" — rounded-lg, bg-input border-border. Table/form search pattern (looks like Input component).
 */
type SearchBoxVariant = "pill" | "square"

function SearchBox({
  value,
  onChange,
  onClear,
  placeholder = "Search...",
  shortcut = false,
  variant = "pill",
  type = "default",
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "onChange" | "type"> & {
  value?: string
  onChange?: (value: string) => void
  onClear?: () => void
  shortcut?: boolean
  variant?: SearchBoxVariant
  type?: "default" | "skeleton"
}) {
  const hasValue = !!value

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value)
  }

  const handleClear = () => {
    onChange?.("")
    onClear?.()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape" && hasValue) {
      e.preventDefault()
      handleClear()
    }
    props.onKeyDown?.(e)
  }

  return (
    <div
      {...figma("Search Box", {
        Variant: variant === "square" ? "Square" : "Pill",
        State: props.disabled ? "Disabled" : "Default",
        Value: hasValue ? "Filled" : "Placeholder",
        Shortcut: shortcut && !hasValue ? "Yes" : "No",
        Type: type === "skeleton" ? "Skeleton" : "Default",
      })}
      className={cn("relative flex items-center", className)}
    >
      <Search className="absolute left-md pointer-events-none size-[16px] text-muted-foreground" />
      <input
        type="search"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={cn(
          "flex w-full h-9 border text-foreground sp-body transition-colors",
          "pl-3xl pr-md",
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:border-border-strong",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border",
          "[&::-webkit-search-cancel-button]:hidden",
          variant !== "square"
            ? "rounded-full bg-muted dark:bg-white/[0.04] border-border dark:border-white/[0.08] hover:border-border dark:hover:border-white/[0.15]"
            : "rounded-lg bg-input border-border hover:border-border-strong",
          hasValue && "pr-3xl",
          shortcut && !hasValue && "pr-[56px]",
        )}
        {...props}
      />
      {hasValue ? (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-md flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          aria-label="Clear search"
        >
          <X className="size-[14px]" />
        </button>
      ) : shortcut ? (
        <kbd className="absolute right-md pointer-events-none hidden sm:inline-flex h-[20px] items-center gap-4xs rounded bg-surface-raised border border-border-subtle px-2xs sp-caption text-muted-foreground">
          <span className="sp-mini">⌘</span>K
        </kbd>
      ) : null}
    </div>
  )
}

function SearchBoxSkeleton({ variant = "pill", className }: { variant?: SearchBoxVariant; className?: string }) {
  return <div data-slot="search-box" {...figma("Search Box", { Variant: variant === "square" ? "Square" : "Pill", State: "Default", Value: "Placeholder", Shortcut: "Yes", Type: "Skeleton" })} className={cn("h-9 bg-muted animate-pulse", variant === "pill" ? "rounded-full" : "rounded-lg", className)} />
}

export { SearchBox, SearchBoxSkeleton }

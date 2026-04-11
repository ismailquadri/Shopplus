import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { cva, type VariantProps } from "class-variance-authority"
import { Check, ChevronDown, ChevronUp } from "lucide-react"

import { cn } from "@/lib/utils"
import { figma } from "@/lib/figma-dev"

/**
 * SprouX Select
 *
 * Figma: [SprouX - DS] Foundation & Component (node 16:1732)
 *
 * Sizes:  lg (40px) | default (36px) | sm (32px) | xs/mini (24px)
 * States: default | focus | error (aria-invalid) | error+focus | disabled
 */

const Select = SelectPrimitive.Root
const SelectGroup = SelectPrimitive.Group
const SelectValue = SelectPrimitive.Value

const selectTriggerVariants = cva(
  "flex w-full items-center rounded-lg border border-border bg-input typo-paragraph-sm text-foreground transition-colors hover:border-border-strong focus:outline-none focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[placeholder]:text-muted-foreground aria-invalid:border-destructive-border aria-invalid:focus-visible:ring-ring-error [&>span]:line-clamp-1",
  {
    variants: {
      size: {
        lg: "h-3xl pl-md pr-xs gap-sm",
        default: "h-9 pl-sm pr-xs gap-xs",
        sm: "h-2xl px-xs gap-2xs",
        xs: "h-2xl px-2xs gap-1",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

function SelectTrigger({
  className,
  size,
  children,
  showIcon,
  showLabel,
  type = "default",
  figmaValue,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> &
  VariantProps<typeof selectTriggerVariants> & {
    showIcon?: boolean
    showLabel?: boolean
    type?: "default" | "skeleton"
    figmaValue?: "Placeholder" | "Filled" | "Empty"
  }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      {...figma("Select", {
        State: props.disabled ? "Disabled" : props["aria-invalid"] ? "Error" : "Default",
        Value: figmaValue || "Placeholder",
        "Show Icon": showIcon ? "Yes" : "No",
        "Show Label": showLabel ? "Yes" : "No",
        Type: type === "skeleton" ? "Skeleton" : "Select",
      })}
      className={cn(selectTriggerVariants({ size, className }))}
      {...props}
    >
      <div className="flex-1 flex items-center gap-sm">
        {children}
      </div>
      <SelectPrimitive.Icon asChild>
        <ChevronDown className="size-md text-muted-foreground shrink-0" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "popper",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={cn(
          "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-lg border border-border bg-card text-foreground shadow-md",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=top]:-translate-y-1",
          className
        )}
        position={position}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          className={cn(
            "p-1",
            position === "popper" &&
              "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(
        "px-xs py-2xs typo-paragraph-mini-bold text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2xs pl-xs pr-2xl typo-paragraph-sm outline-none transition-colors hover:bg-accent focus:bg-accent focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      <span className="absolute right-xs flex size-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check className="size-md" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronUp className="size-md" />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronDown className="size-md" />
    </SelectPrimitive.ScrollDownButton>
  )
}

function SelectSkeleton({ size = "default", className }: { size?: "xs" | "sm" | "default" | "lg"; className?: string }) {
  const h = { xs: "h-2xl", sm: "h-2xl", default: "h-9", lg: "h-3xl" }[size]
  return <div data-slot="select-trigger" {...figma("Select", { State: "Default", Value: "Placeholder", "Show Icon": "No", "Show Label": "No", Type: "Skeleton" })} className={cn("w-full rounded-lg bg-muted animate-pulse", h, className)} />
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectSkeleton,
  SelectTrigger,
  SelectValue,
  selectTriggerVariants,
}

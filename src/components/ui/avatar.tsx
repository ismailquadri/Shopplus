import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"
import { figma, AVATAR_SIZE } from "@/lib/figma-dev"

/**
 * SprouX Avatar
 *
 * Figma: [SprouX - DS] Foundation & Component
 *
 * User avatar with image + fallback (initials or icon).
 */
function Avatar({
  className,
  children,
  avatarSize,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & { avatarSize?: "sm" | "default" | "lg" }) {
  const hasImage = React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && child.type === AvatarImage
  )
  const sizeClass = avatarSize === "sm" ? "size-8" : avatarSize === "lg" ? "size-14" : "size-10"
  const figmaSize = avatarSize ? AVATAR_SIZE[avatarSize] : AVATAR_SIZE[className?.includes("size-8") ? "sm" : className?.includes("size-14") ? "lg" : "default"]
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      {...figma("Avatar", {
        Type: hasImage ? "Image" : "Text",
        Size: figmaSize ?? "Default",
      })}
      className={cn(
        "relative flex shrink-0 overflow-hidden rounded-full border border-border",
        sizeClass,
        className
      )}
      {...props}
    >
      {children}
    </AvatarPrimitive.Root>
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full", className)}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-muted-foreground typo-paragraph-sm-bold",
        className
      )}
      {...props}
    />
  )
}

function AvatarSkeleton({ size = "default", className }: { size?: "sm" | "default" | "lg"; className?: string }) {
  const s = { sm: "size-8", default: "size-10", lg: "size-14" }[size]
  return (
    <div
      data-slot="avatar"
      {...figma("Avatar", { Type: "Skeleton", Size: AVATAR_SIZE[size] ?? "Default" })}
      className={cn("shrink-0 rounded-full bg-muted animate-pulse", s, className)}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarSkeleton }

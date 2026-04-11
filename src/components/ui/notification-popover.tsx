import {
  ShoppingCart,
  AlertTriangle,
  TrendingUp,
  MessageSquare,
  Users,
  Bell,
  Check,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { figma } from "@/lib/figma-dev"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ListItem } from "@/components/ui/list-item"

/* ── Default notification data ── */
const DEFAULT_NOTIFICATIONS = [
  { id: "1", icon: <ShoppingCart className="size-[15px]" />, title: "New order #SP-4821", desc: "Emily Zhang placed a $284.00 order", time: "2 min ago", read: false, category: "order" as const },
  { id: "2", icon: <AlertTriangle className="size-[15px]" />, title: "Low stock alert", desc: 'MacBook Pro 14" has only 12 units left', time: "18 min ago", read: false, category: "warning" as const },
  { id: "3", icon: <TrendingUp className="size-[15px]" />, title: "Revenue milestone", desc: "Monthly revenue crossed $100k!", time: "1h ago", read: false, category: "success" as const },
  { id: "4", icon: <MessageSquare className="size-[15px]" />, title: "New review", desc: "5-star review on Apple AirPods Pro", time: "2h ago", read: true, category: "info" as const },
  { id: "5", icon: <Users className="size-[15px]" />, title: "Team invite accepted", desc: "Marcus Johnson joined your workspace", time: "3h ago", read: true, category: "info" as const },
]

/* ── Types ── */
export interface NotificationItem {
  id: string
  icon: React.ReactNode
  title: string
  desc: string
  time: string
  read: boolean
  category: "order" | "warning" | "success" | "info"
}

interface NotificationPopoverProps {
  /** Notification items to display */
  notifications?: NotificationItem[]
  /** Callback when "Mark all read" is clicked */
  onMarkAllRead?: () => void
  /** Callback when a notification is clicked */
  onNotificationClick?: (id: string) => void
  /** Callback when a notification dismiss (X) is clicked */
  onNotificationDismiss?: (id: string) => void
  /** Callback when "View all notifications" is clicked */
  onViewAll?: () => void
  /** Breakpoint for responsive sizing — used by Figma extraction */
  breakpoint?: "desktop" | "tablet" | "mobile"
  /** Additional className */
  className?: string
}

/**
 * Notification Popover — standalone panel content for the header bell dropdown.
 *
 * Figma: "Notification Popover" ComponentSet
 * Properties: Breakpoint (Desktop / Tablet / Mobile)
 *
 * Usage in Popover:
 * ```tsx
 * <PopoverContent align="end" className="p-0" sideOffset={8}>
 *   <NotificationPopover
 *     notifications={notifications}
 *     onMarkAllRead={markAllRead}
 *     onNotificationClick={markRead}
 *     onNotificationDismiss={removeNotif}
 *     onViewAll={() => navigate("/notifications")}
 *   />
 * </PopoverContent>
 * ```
 */
export function NotificationPopover({
  notifications = DEFAULT_NOTIFICATIONS,
  onMarkAllRead,
  onNotificationClick,
  onNotificationDismiss,
  onViewAll,
  breakpoint = "desktop",
  className,
}: NotificationPopoverProps) {
  const unreadCount = notifications.filter((n) => !n.read).length
  const figmaBreakpoint = breakpoint === "desktop" ? "Desktop" : breakpoint === "tablet" ? "Tablet" : "Mobile"

  return (
    <div
      {...figma("Notification Popover", { Breakpoint: figmaBreakpoint })}
      className={cn(
        "bg-card border border-border rounded-xl shadow-lg overflow-hidden",
        breakpoint === "mobile" ? "w-[343px]" : "w-[380px]",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center px-xl py-md border-b border-border-subtle dark:border-white/[0.06] gap-md">
        <div className="flex items-center gap-sm flex-1">
          <h4 className="sp-h5 text-foreground">Notifications</h4>
          {unreadCount > 0 && (
            <Badge variant="default" level="secondary" size="sm">{unreadCount} new</Badge>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="ghost" size="xs" className="sp-caption text-muted-foreground gap-2xs" onClick={onMarkAllRead}>
            <Check className="size-[12px]" /> Mark all read
          </Button>
        )}
      </div>

      {/* Body — scrollable notification list */}
      <div className="max-h-[360px] overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-2xl text-center">
            <Bell className="size-[24px] text-muted-foreground mb-sm" />
            <p className="sp-body-medium text-foreground">All caught up!</p>
            <p className="sp-caption text-muted-foreground mt-2xs">No notifications to show.</p>
          </div>
        ) : (
          notifications.map((n) => (
            <ListItem
              key={n.id}
              type="notification"
              id={n.id}
              title={n.title}
              description={n.desc}
              time={n.time}
              icon={n.icon}
              category={n.category}
              unread={!n.read}
              value={n.read ? "read" : "unread"}
              onClick={() => onNotificationClick?.(n.id)}
              onDismiss={() => onNotificationDismiss?.(n.id)}
            />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border-subtle dark:border-white/[0.06] px-xl py-sm">
        <Button
          variant="ghost"
          size="sm"
          className="w-full sp-label text-muted-foreground justify-center"
          onClick={onViewAll}
        >
          View all notifications
        </Button>
      </div>
    </div>
  )
}

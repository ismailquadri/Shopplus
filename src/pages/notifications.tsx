import { useState, useEffect } from "react"
import {
  ShoppingCart, AlertTriangle, TrendingUp, MessageSquare, Users,
  Package, CreditCard, Bell, CheckCircle2,
  Check,
} from "lucide-react"
import { toast } from "sonner"

import { Card } from "@/components/ui/card"
import { Widget } from "@/components/ui/widget"
import { Button, ButtonSkeleton } from "@/components/ui/button"
import { ListItem } from "@/components/ui/list-item"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { TabsListSkeleton } from "@/components/ui/tabs"

interface Notification {
  id: string
  icon: React.ElementType
  title: string
  desc: string
  time: string
  read: boolean
  type: "order" | "warning" | "success" | "info"
}

const ALL_NOTIFICATIONS: Notification[] = [
  { id: "1", icon: ShoppingCart, title: "New order #SP-4821", desc: "Emily Zhang placed a $284.00 order", time: "2 min ago", read: false, type: "order" },
  { id: "2", icon: AlertTriangle, title: "Low stock alert", desc: 'MacBook Pro 14" has only 12 units left', time: "18 min ago", read: false, type: "warning" },
  { id: "3", icon: TrendingUp, title: "Revenue milestone", desc: "Monthly revenue crossed $100k!", time: "1h ago", read: false, type: "success" },
  { id: "4", icon: MessageSquare, title: "New review", desc: "5-star review on Apple AirPods Pro", time: "2h ago", read: true, type: "info" },
  { id: "5", icon: Users, title: "Team invite accepted", desc: "Marcus Johnson joined your workspace", time: "3h ago", read: true, type: "info" },
  { id: "6", icon: Package, title: "Product published", desc: "Nike Air Jordan 1 is now live", time: "5h ago", read: true, type: "success" },
  { id: "7", icon: CreditCard, title: "Payment received", desc: "Invoice #INV-0042 paid — $1,250.00", time: "6h ago", read: true, type: "order" },
  { id: "8", icon: Bell, title: "Scheduled report ready", desc: "Monthly Revenue Summary is available", time: "8h ago", read: true, type: "info" },
  { id: "9", icon: ShoppingCart, title: "New order #SP-4820", desc: "Marcus Johnson placed a $156.00 order", time: "12h ago", read: true, type: "order" },
  { id: "10", icon: CheckCircle2, title: "Order delivered", desc: "Order #SP-4815 was delivered successfully", time: "1d ago", read: true, type: "success" },
  { id: "11", icon: AlertTriangle, title: "Failed payment", desc: "Payment retry needed for Invoice #INV-0039", time: "1d ago", read: true, type: "warning" },
  { id: "12", icon: Users, title: "New user registered", desc: "sophia.brown@email.com signed up", time: "2d ago", read: true, type: "info" },
]


function NotificationsSkeleton() {
  return (
    <div className="flex flex-col gap-lg">
      <div className="flex items-center gap-sm">
        <div className="flex-1">
          <Skeleton textStyle="sp-h2" className="w-[140px]" />
          <Skeleton textStyle="sp-caption" className="w-[160px] mt-3xs" />
        </div>
        <ButtonSkeleton size="sm" className="w-[120px]" />
      </div>
      <TabsListSkeleton variant="pill" className="w-[280px]" />
      <Card size="none">
        <div className="flex flex-col divide-y divide-border">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex items-start gap-sm px-md py-sm">
              <Skeleton className="size-[32px] rounded-lg shrink-0" />
              <div className="flex-1 min-w-0">
                <Skeleton textStyle="sp-body-semibold" className="w-[180px]" />
                <Skeleton textStyle="sp-caption" className="w-[250px] mt-3xs" />
              </div>
              <Skeleton textStyle="sp-caption" className="w-[60px] shrink-0" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default function NotificationsPage() {
  const [loading, setLoading] = useState(true)
  const [notifications, setNotifications] = useState(ALL_NOTIFICATIONS)
  const [filter, setFilter] = useState("all")

  useEffect(() => { const t = setTimeout(() => setLoading(false), 800); return () => clearTimeout(t) }, [])

  const unreadCount = notifications.filter((n) => !n.read).length
  const filtered = filter === "all" ? notifications : filter === "unread" ? notifications.filter((n) => !n.read) : notifications.filter((n) => n.read)

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
    toast.success("All notifications marked as read")
  }

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n))
  }

  const deleteNotif = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
    toast.success("Notification removed")
  }

  if (loading) return <NotificationsSkeleton />

  return (
    <div className="flex flex-col gap-lg">
      {/* Page header */}
      <div className="flex items-center gap-sm">
        <div className="flex-1">
          <h1 className="sp-h2 text-foreground">Notifications</h1>
          <p className="sp-caption text-muted-foreground mt-3xs">{unreadCount} unread notification{unreadCount !== 1 && "s"}</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllRead}>
            <Check className="size-[14px] mr-xs" /> Mark all read
          </Button>
        )}
      </div>

      {/* Filter tabs */}
      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList className="rounded-full">
          <TabsTrigger value="all" className="rounded-full">All ({notifications.length})</TabsTrigger>
          <TabsTrigger value="unread" className="rounded-full">Unread ({unreadCount})</TabsTrigger>
          <TabsTrigger value="read" className="rounded-full">Read ({notifications.length - unreadCount})</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Notification list */}
      <Card size="none"><Widget content="notifications-list" parent="card" position="Notifications">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-3xl gap-md">
            <Bell className="size-[32px] text-muted-foreground" />
            <p className="sp-body text-muted-foreground">No notifications</p>
          </div>
        ) : (
          <div className="flex flex-col divide-y divide-border">
            {filtered.map((n) => (
              <ListItem
                key={n.id}
                type="notification"
                id={n.id}
                title={n.title}
                description={n.desc}
                time={n.time}
                icon={<n.icon className="size-[15px]" />}
                category={n.type}
                unread={!n.read}
                value={n.read ? "read" : "unread"}
                onClick={() => markRead(n.id)}
                onDismiss={() => deleteNotif(n.id)}
              />
            ))}
          </div>
        )}
      </Widget></Card>
    </div>
  )
}

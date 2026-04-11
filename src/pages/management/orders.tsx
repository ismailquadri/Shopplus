import { useState, useEffect, useCallback, useMemo } from "react"
import { Link } from "react-router-dom"
import {
  MoreHorizontal,
  RefreshCw,
  WifiOff,
  Loader2,
  ShoppingCart,
  DollarSign,
  Clock,
  PackageCheck,
  Eye,
  Pencil,
  Download,
  XCircle,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import { Button, ButtonSkeleton } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SearchBox, SearchBoxSkeleton } from "@/components/ui/search-box"
import { Label } from "@/components/ui/label"
import { Badge, BadgeSkeleton } from "@/components/ui/badge"
import { Checkbox, CheckboxSkeleton } from "@/components/ui/checkbox"
import { Skeleton } from "@/components/ui/skeleton"
import { Thumbnail, ThumbnailSkeleton } from "@/components/ui/thumbnail"
import { Widget, WidgetSheet, WidgetAlertDialog } from "@/components/ui/widget"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectSkeleton,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCard,
  TableCardRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationSkeleton,
} from "@/components/ui/pagination"
import { Tabs, TabsList, TabsTrigger, TabsListSkeleton } from "@/components/ui/tabs"
import { TooltipProvider } from "@/components/ui/tooltip"
import { toast } from "sonner"

import { orders, type Order } from "@/data/orders"

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function DCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <Card className={`h-full ${className}`}>
      {children}
    </Card>
  )
}

function OrdersSkeleton() {
  const KpiSk = () => (
    <div className="flex items-center gap-md">
      <ThumbnailSkeleton size="default" shape="square" />
      <div>
        <Skeleton textStyle="sp-kpi-md" className="w-16" />
        <Skeleton textStyle="sp-caption" className="w-24" />
      </div>
    </div>
  )
  const MobileCardSk = () => (
    <TableCard>
      <TableCardRow className="gap-sm">
        <div className="flex items-center gap-xs min-w-0">
          <CheckboxSkeleton showLabel={false} className="shrink-0" />
          <Skeleton textStyle="sp-body-semibold" className="w-[70px]" />
        </div>
        <div className="flex items-center gap-xs">
          <BadgeSkeleton size="sm" className="w-[65px]" />
          <ButtonSkeleton size="icon-xs" className="shrink-0" />
        </div>
      </TableCardRow>
      <TableCardRow className="gap-sm">
        <div className="min-w-0 flex-1"><Skeleton textStyle="sp-body-medium" className="w-3/4" /><Skeleton textStyle="sp-caption" /></div>
        <Skeleton textStyle="sp-body-semibold" className="w-[50px] ml-md" />
      </TableCardRow>
      <TableCardRow className="sp-caption text-muted-foreground gap-sm">
        <Skeleton textStyle="sp-caption" className="w-[100px]" />
        <Skeleton textStyle="sp-caption" className="w-[70px]" />
      </TableCardRow>
    </TableCard>
  )
  return (
    <div className="flex flex-col gap-lg">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg">
        {[1, 2, 3, 4].map(i => <Card key={i} className="shadow-none"><KpiSk /></Card>)}
      </div>
      <Card size="none" className="shadow-none">
        <div className="flex flex-col">
          <div className="relative p-md pb-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-md">
              <div className="flex-1 flex items-center gap-md">
                <div>
                  <Skeleton textStyle="sp-h4" className="w-[120px]" />
                  <Skeleton textStyle="sp-caption" className="w-[90px] mt-3xs" />
                </div>
                <ButtonSkeleton size="icon-xs" />
              </div>
              <SelectSkeleton className="sm:hidden w-full" />
              <TabsListSkeleton variant="pill" className="hidden sm:inline-flex" />
            </div>
          </div>
          <div className="flex items-stretch gap-sm px-md py-lg flex-col sm:flex-row sm:items-center">
            <div className="flex-1"><SearchBoxSkeleton variant="square" /></div>
            <SelectSkeleton className="w-full sm:w-auto" />
          </div>
          {/* Mobile cards */}
          <div className="md:hidden flex flex-col gap-sm p-md">
            {[...Array(5)].map((_, i) => <MobileCardSk key={i} />)}
          </div>
          {/* Desktop table */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[48px] !py-0 !pr-0 !pl-md"><CheckboxSkeleton showLabel={false} /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[55px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[65px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[45px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[40px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[55px]" /></TableHead>
                  <TableHead className="text-right"><Skeleton textStyle="sp-caption" className="w-[35px] ml-auto" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[35px]" /></TableHead>
                  <TableHead className="text-right"><Skeleton textStyle="sp-caption" className="w-[24px] ml-auto" /></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...Array(10)].map((_, i) => <TableRowSkeleton key={i} />)}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center gap-lg px-xl py-md border-t border-border">
            <div className="flex-1"><Skeleton textStyle="sp-caption" className="w-[130px]" /></div>
            <PaginationSkeleton items={3} className="w-auto mx-0 md:hidden" />
            <PaginationSkeleton items={5} className="w-auto mx-0 hidden md:flex" />
          </div>
        </div>
      </Card>
    </div>
  )
}

function EmptyState({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-2xl text-center">
      <Thumbnail type="icon" shape="circle" size="default" color="surface" icon={<Icon className="size-[18px]" />} className="mb-md" />
      <p className="sp-body-semibold text-foreground">{title}</p>
      <p className="sp-caption text-muted-foreground mt-2xs">{description}</p>
    </div>
  )
}

function TableRowSkeleton() {
  return (
    <TableRow>
      <TableCell className="!py-0 !pr-0 !pl-md"><CheckboxSkeleton showLabel={false} /></TableCell>
      <TableCell><Skeleton textStyle="sp-body-semibold" className="w-[70px]" /></TableCell>
      <TableCell><div className="flex flex-col min-w-0"><Skeleton textStyle="sp-body-semibold" className="w-[110px]" /><Skeleton textStyle="sp-caption" className="w-[150px]" /></div></TableCell>
      <TableCell><BadgeSkeleton size="sm" className="w-[65px]" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[45px]" /></TableCell>
      <TableCell><BadgeSkeleton size="sm" className="w-[55px]" /></TableCell>
      <TableCell className="text-right"><Skeleton textStyle="sp-body-semibold" className="w-[50px] ml-auto" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[70px]" /></TableCell>
      <TableCell className="text-right"><ButtonSkeleton size="icon-xs" /></TableCell>
    </TableRow>
  )
}

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */

const statusConfig: Record<Order["status"], { label: string; dotClass: string; badgeVariant: "default" | "warning" | "success" | "destructive" | "emphasis" | "secondary" }> = {
  pending: {
    label: "Pending",
    dotClass: "bg-warning",
    badgeVariant: "warning",
  },
  processing: {
    label: "Processing",
    dotClass: "bg-primary animate-pulse",
    badgeVariant: "emphasis",
  },
  shipped: {
    label: "Shipped",
    dotClass: "bg-info",
    badgeVariant: "emphasis",
  },
  delivered: {
    label: "Delivered",
    dotClass: "bg-success",
    badgeVariant: "success",
  },
  cancelled: {
    label: "Cancelled",
    dotClass: "bg-destructive",
    badgeVariant: "destructive",
  },
  refunded: {
    label: "Refunded",
    dotClass: "bg-muted-foreground",
    badgeVariant: "secondary",
  },
}

const paymentLabel: Record<Order["paymentMethod"], string> = {
  card: "Card",
  paypal: "PayPal",
  bank_transfer: "Bank Transfer",
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function OrdersPage() {
  const [loading, setLoading] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<"online" | "offline">("online")
  const [refreshing, setRefreshing] = useState(false)
  const [search, setSearch] = useState("")
  const [paymentFilter, setPaymentFilter] = useState("all")
  const [statusTab, setStatusTab] = useState("all")
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [page, setPage] = useState(1)
  const [detailSheet, setDetailSheet] = useState<string | null>(null)
  const [editSheet, setEditSheet] = useState<string | null>(null)
  const [editStatus, setEditStatus] = useState<string>("")
  const [editAddress, setEditAddress] = useState("")
  const [saving, setSaving] = useState(false)
  const [cancelTarget, setCancelTarget] = useState<Order | null>(null)
  const perPage = 10

  // Loading
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  // Network
  useEffect(() => {
    const goOnline = () => { setConnectionStatus("online"); toast.success("Connection restored") }
    const goOffline = () => { setConnectionStatus("offline"); toast.error("You are offline") }
    window.addEventListener("online", goOnline)
    window.addEventListener("offline", goOffline)
    if (!navigator.onLine) setConnectionStatus("offline")
    return () => { window.removeEventListener("online", goOnline); window.removeEventListener("offline", goOffline) }
  }, [])

  // Clear selection when filters or page change
  useEffect(() => { setSelected(new Set()) }, [search, paymentFilter, statusTab, page])

  // Filter
  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (search) {
        const q = search.toLowerCase()
        if (!o.id.toLowerCase().includes(q) && !o.customerName.toLowerCase().includes(q) && !o.customerEmail.toLowerCase().includes(q)) return false
      }
      if (paymentFilter !== "all" && o.paymentMethod !== paymentFilter) return false
      if (statusTab !== "all" && o.status !== statusTab) return false
      return true
    })
  }, [search, paymentFilter, statusTab])

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  // Bulk select
  const allSelected = paginated.length > 0 && paginated.every((o) => selected.has(o.id))
  function toggleAll() {
    const next = new Set(selected)
    if (allSelected) paginated.forEach((o) => next.delete(o.id))
    else paginated.forEach((o) => next.add(o.id))
    setSelected(next)
  }
  function toggleOne(id: string) {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id); else next.add(id)
    setSelected(next)
  }

  // KPI
  const totalRevenue = orders.reduce((sum, o) => o.status !== "cancelled" && o.status !== "refunded" ? sum + o.total : sum, 0)
  const pendingCount = orders.filter((o) => o.status === "pending" || o.status === "processing").length
  const deliveredCount = orders.filter((o) => o.status === "delivered").length
  const totalOrders = orders.length

  // Handlers
  const handleRefresh = useCallback(() => {
    setRefreshing(true)
    setTimeout(() => { setRefreshing(false); toast.success("Orders refreshed") }, 800)
  }, [])

  const openEditSheet = useCallback((order: Order) => {
    setEditSheet(order.id)
    setEditStatus(order.status)
    setEditAddress(order.shippingAddress)
  }, [])

  const handleSaveEdit = useCallback(() => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setEditSheet(null)
      toast.success("Order updated")
    }, 800)
  }, [])

  const handleCancelConfirm = useCallback(() => {
    if (!cancelTarget) return
    toast.success(`Order ${cancelTarget.id} cancelled`)
    setCancelTarget(null)
  }, [cancelTarget])

  const handleBulkExport = useCallback(() => {
    toast(`Exporting ${selected.size} orders...`)
    setTimeout(() => { toast.success("Export complete"); setSelected(new Set()) }, 800)
  }, [selected.size])

  const handleBulkCancel = useCallback(() => {
    toast.success(`${selected.size} order${selected.size > 1 ? "s" : ""} cancelled`)
    setSelected(new Set())
  }, [selected.size])

  const detailOrder = detailSheet ? orders.find((o) => o.id === detailSheet) : null
  const editOrder = editSheet ? orders.find((o) => o.id === editSheet) : null

  if (loading) return <OrdersSkeleton />

  const StatusBadge = ({ status }: { status: Order["status"] }) => {
    const cfg = statusConfig[status]
    return (
      <Badge variant={cfg.badgeVariant} level="secondary" size="sm">{cfg.label}</Badge>
    )
  }

  const OrderActions = ({ order }: { order: Order }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground" aria-label="More options">
          <MoreHorizontal className="size-[14px]" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setDetailSheet(order.id)}>
          <Eye className="size-[14px]" /> View Details
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to={`/management/orders/${order.id}`}>
            <Eye className="size-[14px]" /> Full Page
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => openEditSheet(order)}>
          <Pencil className="size-[14px]" /> Edit Order
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => { toast(`Exporting ${order.id}...`); setTimeout(() => toast.success("Export complete"), 800) }}>
          <Download className="size-[14px]" /> Export
        </DropdownMenuItem>
        {order.status !== "cancelled" && order.status !== "refunded" && order.status !== "delivered" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => setCancelTarget(order)}>
              <XCircle className="size-[14px]" /> Cancel Order
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex flex-col gap-lg">
        {/* Offline banner */}
        {connectionStatus === "offline" && (
          <div className="flex items-center gap-sm px-lg py-sm rounded-xl bg-warning-subtle border border-warning-border text-warning-subtle-foreground">
            <WifiOff className="size-[16px] shrink-0" />
            <p className="sp-body-medium flex-1">You're offline. Some data may not be up to date.</p>
            <Button variant="ghost" size="xs" className="text-warning-subtle-foreground hover:text-warning" onClick={() => window.location.reload()}>
              <RefreshCw className="size-[13px]" /> Reconnect
            </Button>
          </div>
        )}

        {/* Page header */}
        <div className="flex items-center gap-sm">
          <div className="flex-1">
            <p className="sp-caption text-muted-foreground">Management</p>
            <h1 className="sp-h3 text-foreground">Orders</h1>
          </div>
          <Button variant="outline" className="shrink-0" onClick={() => { toast("Exporting all orders..."); setTimeout(() => toast.success("Export complete"), 1200) }}>
            <Download className="mr-xs size-[14px]" />
            Export
          </Button>
        </div>

        {/* KPI summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg stagger-children">
          <Card className="h-full"><Widget content="kpi-orders-total" parent="card" position="Orders" overrideValue={String(totalOrders)} /></Card>
          <Card className="h-full"><Widget content="kpi-orders-revenue" parent="card" position="Orders" overrideValue={`$${(totalRevenue / 1_000).toFixed(0)}K`} /></Card>
          <Card className="h-full"><Widget content="kpi-orders-pending" parent="card" position="Orders" overrideValue={String(pendingCount)} /></Card>
          <Card className="h-full"><Widget content="kpi-orders-delivered" parent="card" position="Orders" overrideValue={String(deliveredCount)} /></Card>
        </div>

        {/* Orders table card */}
        <Card size="none" className="h-full"><Widget content="orders-table" parent="card" position="Orders">
          {/* Card header */}
          <div className="relative p-md pb-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-md">
              <div className="flex-1 flex items-center gap-md">
                <div>
                  <h3 className="sp-h4 text-foreground">All Orders</h3>
                  <p className="sp-caption text-muted-foreground mt-3xs">{filtered.length} orders found</p>
                </div>
                <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground" onClick={handleRefresh} aria-label="Refresh">
                  <RefreshCw className={`size-[13px] ${refreshing ? "animate-spin" : ""}`} />
                </Button>
              </div>
              {/* Mobile: Select dropdown */}
              <Select value={statusTab} onValueChange={(v) => { setStatusTab(v); setPage(1) }}>
                <SelectTrigger className="sm:hidden w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="processing">Processing</SelectItem>
                  <SelectItem value="shipped">Shipped</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
              {/* Desktop: Pill tabs */}
              <Tabs value={statusTab} onValueChange={(v) => { setStatusTab(v); setPage(1) }}>
                <TabsList className="rounded-full hidden sm:inline-flex">
                  <TabsTrigger value="all" className="rounded-full">All</TabsTrigger>
                  <TabsTrigger value="pending" className="rounded-full">Pending</TabsTrigger>
                  <TabsTrigger value="processing" className="rounded-full">Processing</TabsTrigger>
                  <TabsTrigger value="shipped" className="rounded-full">Shipped</TabsTrigger>
                  <TabsTrigger value="delivered" className="rounded-full">Delivered</TabsTrigger>
                  <TabsTrigger value="cancelled" className="rounded-full">Cancelled</TabsTrigger>
                  <TabsTrigger value="refunded" className="rounded-full">Refunded</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            {/* Bulk action overlay */}
            {selected.size > 0 && (
              <div className="absolute inset-0 flex items-center gap-sm px-xl bg-background rounded-t-2xl">
                <p className="sp-body-semibold text-primary flex-1">{selected.size} order{selected.size > 1 ? "s" : ""} selected</p>
                <div className="flex items-center gap-sm">
                  <Button variant="outline" size="sm" onClick={handleBulkExport}>
                    <Download className="size-[13px] mr-xs" /> Export
                  </Button>
                  <Button variant="destructive-secondary" size="sm" onClick={handleBulkCancel}>
                    <XCircle className="size-[13px] mr-xs" /> Cancel
                  </Button>
                  <Button variant="ghost" size="xs" onClick={() => setSelected(new Set())}>
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Search + Payment filter */}
          <div className="flex items-stretch gap-sm px-md py-lg flex-col sm:flex-row sm:items-center">
            <SearchBox
              variant="square"
              placeholder="Search by order ID, customer or email..."
              value={search}
              onChange={(v) => { setSearch(v); setPage(1) }}
              aria-label="Search"
              className="flex-1"
            />
            <Select value={paymentFilter} onValueChange={(v) => { setPaymentFilter(v); setPage(1) }}>
              <SelectTrigger className="w-full sm:w-auto">
                <SelectValue placeholder="Payment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                <SelectItem value="card">Card</SelectItem>
                <SelectItem value="paypal">PayPal</SelectItem>
                <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mobile card list — below md */}
          <div className="md:hidden p-md">
            {refreshing ? (
              <div className="flex flex-col gap-sm">
                {[...Array(3)].map((_, i) => (
                  <TableCard key={i}>
                    <TableCardRow className="gap-sm">
                      <div className="flex items-center gap-xs min-w-0">
                        <CheckboxSkeleton showLabel={false} className="shrink-0" />
                        <Skeleton textStyle="sp-body-semibold" className="w-[70px]" />
                      </div>
                      <div className="flex items-center gap-xs">
                        <BadgeSkeleton size="sm" className="w-[65px]" />
                        <ButtonSkeleton size="icon-xs" className="shrink-0" />
                      </div>
                    </TableCardRow>
                    <TableCardRow className="gap-sm">
                      <div className="min-w-0 flex-1"><Skeleton textStyle="sp-body-medium" className="w-3/4" /><Skeleton textStyle="sp-caption" /></div>
                      <Skeleton textStyle="sp-body-semibold" className="w-[50px] ml-md" />
                    </TableCardRow>
                    <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                      <Skeleton textStyle="sp-caption" className="w-[100px]" />
                      <Skeleton textStyle="sp-caption" className="w-[70px]" />
                    </TableCardRow>
                  </TableCard>
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <EmptyState icon={ShoppingCart} title="No orders found" description="Try adjusting your filters or search terms." />
            ) : (
              <div className="flex flex-col gap-sm">
                {paginated.map((order) => (
                  <TableCard key={order.id} onClick={() => setDetailSheet(order.id)} className={selected.has(order.id) ? "border-primary/30 bg-primary-10" : undefined}>
                    <TableCardRow className="gap-sm">
                      <div className="flex items-center gap-xs min-w-0">
                        <Checkbox checked={selected.has(order.id)} onCheckedChange={() => toggleOne(order.id)} aria-label={`Select ${order.id}`} className="shrink-0" onClick={(e) => e.stopPropagation()} />
                        <span className="sp-body-semibold text-primary">{order.id}</span>
                      </div>
                      <div className="flex items-center gap-xs" onClick={(e) => e.stopPropagation()}>
                        <StatusBadge status={order.status} />
                        <OrderActions order={order} />
                      </div>
                    </TableCardRow>
                    <TableCardRow className="gap-sm">
                      <div className="min-w-0 flex-1">
                        <p className="sp-body-medium text-foreground truncate">{order.customerName}</p>
                        <p className="sp-caption text-muted-foreground truncate">{order.customerEmail}</p>
                      </div>
                      <p className="sp-body-semibold text-foreground ml-md">${order.total.toLocaleString()}</p>
                    </TableCardRow>
                    <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                      <span>{order.items.length} item{order.items.length !== 1 && "s"} · {paymentLabel[order.paymentMethod]}</span>
                      <span>{order.createdAt}</span>
                    </TableCardRow>
                  </TableCard>
                ))}
              </div>
            )}
          </div>

          {/* Table — md and above */}
          <div className="hidden md:block">
            <Table className="table-fixed min-w-[700px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[48px] !py-0 !pr-0 !pl-md">
                    <Checkbox checked={allSelected} onCheckedChange={toggleAll} aria-label="Select all" />
                  </TableHead>
                  <TableHead className="sp-label w-[11%]">Order ID</TableHead>
                  <TableHead className="sp-label w-[22%]">Customer</TableHead>
                  <TableHead className="sp-label w-[13%]">Status</TableHead>
                  <TableHead className="sp-label w-[8%]">Items</TableHead>
                  <TableHead className="sp-label w-[12%]">Payment</TableHead>
                  <TableHead className="sp-label text-right w-[12%]">Total</TableHead>
                  <TableHead className="sp-label w-[11%]">Date</TableHead>
                  <TableHead className="sp-label text-right w-[7%]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {refreshing ? (
                  [...Array(perPage)].map((_, i) => <TableRowSkeleton key={i} />)
                ) : paginated.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="border-0">
                      <EmptyState icon={ShoppingCart} title="No orders found" description="Try adjusting your filters or search terms." />
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((order) => (
                    <TableRow key={order.id} className="group cursor-pointer" data-state={selected.has(order.id) ? "selected" : undefined} onClick={() => setDetailSheet(order.id)}>
                      <TableCell className="!py-0 !pr-0 !pl-md" onClick={(e) => e.stopPropagation()}>
                        <Checkbox checked={selected.has(order.id)} onCheckedChange={() => toggleOne(order.id)} aria-label={`Select ${order.id}`} />
                      </TableCell>
                      <TableCell>
                        <span className="sp-body-semibold text-primary">
                          {order.id}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="min-w-0">
                          <p className="sp-body-semibold text-foreground truncate">{order.customerName}</p>
                          <p className="sp-caption text-muted-foreground truncate">{order.customerEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={order.status} />
                      </TableCell>
                      <TableCell className="sp-caption text-muted-foreground">
                        {order.items.length} item{order.items.length !== 1 && "s"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" size="sm">
                          {paymentLabel[order.paymentMethod]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right sp-body-semibold text-foreground">
                        ${order.total.toLocaleString()}
                      </TableCell>
                      <TableCell className="sp-caption text-muted-foreground">
                        {order.createdAt}
                      </TableCell>
                      <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                        <OrderActions order={order} />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-end gap-lg pt-lg border-t border-border mt-md">
                <p className="sp-caption text-muted-foreground whitespace-nowrap mr-auto">
                  Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
                </p>
                <Pagination className="w-auto mx-0">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => setPage(Math.max(1, page - 1))}
                        className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      let pageNum: number
                      if (totalPages <= 5) pageNum = i + 1
                      else if (page <= 3) pageNum = i + 1
                      else if (page >= totalPages - 2) pageNum = totalPages - 4 + i
                      else pageNum = page - 2 + i
                      return (
                        <PaginationItem key={pageNum}>
                          <PaginationLink isActive={page === pageNum} onClick={() => setPage(pageNum)} className="cursor-pointer">
                            {pageNum}
                          </PaginationLink>
                        </PaginationItem>
                      )
                    })}
                    <PaginationItem>
                      <PaginationNext
                        onClick={() => setPage(Math.min(totalPages, page + 1))}
                        className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </div>
        </Widget></Card>

        {/* Order Detail Sheet */}
        <Sheet open={detailSheet !== null} onOpenChange={(open) => !open && setDetailSheet(null)}>
          <SheetContent className="sm:max-w-[520px]">
            {detailOrder && (
              <WidgetSheet content="order-detail" title={detailOrder.id} description={`Order placed by ${detailOrder.customerName}`} onCancel={() => setDetailSheet(null)}>
                <div className="flex flex-col gap-lg">
                {/* Status + Payment */}
                <div className="flex items-center gap-sm">
                  <StatusBadge status={detailOrder.status} />
                  <Badge variant="outline" size="sm">{paymentLabel[detailOrder.paymentMethod]}</Badge>
                </div>

                {/* Customer info */}
                <div className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
                  <p className="sp-label text-muted-foreground mb-sm">Customer</p>
                  <p className="sp-body-semibold text-foreground">{detailOrder.customerName}</p>
                  <p className="sp-caption text-muted-foreground">{detailOrder.customerEmail}</p>
                  <p className="sp-caption text-muted-foreground mt-xs">{detailOrder.shippingAddress}</p>
                </div>

                {/* Order items */}
                <div>
                  <p className="sp-label text-muted-foreground mb-sm">Items ({detailOrder.items.length})</p>
                  <div className="flex flex-col gap-xs">
                    {detailOrder.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-sm p-md rounded-xl bg-surface-raised dark:bg-surface-inset">
                        <div className="min-w-0 flex-1">
                          <p className="sp-body-semibold text-foreground truncate">{item.productName}</p>
                          <p className="sp-caption text-muted-foreground">{item.quantity} × ${item.unitPrice.toLocaleString()}</p>
                        </div>
                        <p className="sp-body-semibold text-foreground ml-md">${item.total.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Totals */}
                <div className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
                  <div className="flex items-center gap-sm mb-xs">
                    <span className="sp-body text-muted-foreground flex-1">Subtotal</span>
                    <span className="sp-body text-foreground">${detailOrder.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-sm mb-xs">
                    <span className="sp-body text-muted-foreground flex-1">Tax</span>
                    <span className="sp-body text-foreground">${detailOrder.tax.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-border pt-xs mt-xs flex items-center gap-sm">
                    <span className="sp-body-semibold text-foreground flex-1">Total</span>
                    <span className="sp-body-semibold text-foreground">${detailOrder.total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Metadata grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  {[
                    { label: "Order Date", value: detailOrder.createdAt },
                    { label: "Last Updated", value: detailOrder.updatedAt },
                    { label: "Payment", value: paymentLabel[detailOrder.paymentMethod] },
                    { label: "Customer ID", value: detailOrder.customerId },
                  ].map((meta) => (
                    <div key={meta.label} className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
                      <p className="sp-caption text-muted-foreground">{meta.label}</p>
                      <p className="sp-body-semibold text-foreground mt-2xs">{meta.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-sm pt-lg border-t border-border">
                  <Button variant="outline" onClick={() => { setDetailSheet(null); const o = detailOrder; setTimeout(() => openEditSheet(o), 100) }} className="flex-1">
                    <Pencil className="size-[13px] mr-xs" /> Edit
                  </Button>
                  {detailOrder.status !== "cancelled" && detailOrder.status !== "refunded" && detailOrder.status !== "delivered" && (
                    <Button
                      variant="outline"
                      className="text-destructive border-destructive-subtle hover:bg-destructive-subtle flex-1"
                      onClick={() => { setDetailSheet(null); const o = detailOrder; setTimeout(() => setCancelTarget(orders.find((x) => x.id === o.id) ?? null), 100) }}
                    >
                      <XCircle className="size-[13px] mr-xs" /> Cancel Order
                    </Button>
                  )}
                </div>
              </div>
              </WidgetSheet>
            )}
          </SheetContent>
        </Sheet>

        {/* Edit Order Sheet */}
        <Sheet open={editSheet !== null} onOpenChange={(open) => { if (!saving && !open) setEditSheet(null) }}>
          <SheetContent className="sm:max-w-[480px]">
            {editOrder && (
              <WidgetSheet content="edit-order" title="Edit Order" description={editOrder.id} onCancel={() => setEditSheet(null)} onSave={handleSaveEdit} saving={saving}>
                <div className="flex flex-col gap-lg">
                {/* Customer info (read-only) */}
                <div className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
                  <p className="sp-body-semibold text-foreground">{editOrder.customerName}</p>
                  <p className="sp-caption text-muted-foreground">{editOrder.customerEmail}</p>
                  <p className="sp-caption text-muted-foreground mt-xs">
                    {editOrder.items.length} item{editOrder.items.length !== 1 && "s"} · ${editOrder.total.toLocaleString()}
                  </p>
                </div>
                <div className="flex flex-col gap-2xs">
                  <Label className="sp-label">Status</Label>
                  <Select value={editStatus} onValueChange={setEditStatus} disabled={saving}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="shipped">Shipped</SelectItem>
                      <SelectItem value="delivered">Delivered</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                      <SelectItem value="refunded">Refunded</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2xs">
                  <Label className="sp-label">Shipping Address</Label>
                  <Input value={editAddress} onChange={(e) => setEditAddress(e.target.value)} disabled={saving} />
                </div>
              </div>
              </WidgetSheet>
            )}
          </SheetContent>
        </Sheet>

        {/* Cancel Confirmation */}
        <AlertDialog open={cancelTarget !== null} onOpenChange={(open) => !open && setCancelTarget(null)}>
          <AlertDialogContent>
            <WidgetAlertDialog content="cancel-order" onAction={handleCancelConfirm}>
              This will cancel order <span className="font-medium text-foreground">{cancelTarget?.id}</span> for {cancelTarget?.customerName}. This action cannot be undone.
            </WidgetAlertDialog>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </TooltipProvider>
  )
}

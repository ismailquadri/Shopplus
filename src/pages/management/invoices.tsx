import { useState, useEffect, useCallback, useMemo } from "react"
import {
  Download,
  Printer,
  FileText,
  RefreshCw,
  WifiOff,
  MoreHorizontal,
  Eye,
  Pencil,
  XCircle,
  Loader2,
  Clock,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import { Button, ButtonSkeleton } from "@/components/ui/button"
import { SearchBox, SearchBoxSkeleton } from "@/components/ui/search-box"
import { Label } from "@/components/ui/label"
import { Checkbox, CheckboxSkeleton } from "@/components/ui/checkbox"
import { Skeleton } from "@/components/ui/skeleton"
import { Thumbnail, ThumbnailSkeleton } from "@/components/ui/thumbnail"
import { Widget, WidgetSheet, WidgetAlertDialog } from "@/components/ui/widget"
import { Badge, BadgeSkeleton } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectSkeleton,
  SelectValue,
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
  SheetTitle,
  SheetDescription,
  SheetFooter,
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

import { invoices, type Invoice } from "@/data/invoices"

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

function InvoicesSkeleton() {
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
          <div className="flex items-center gap-xs">
            <Skeleton textStyle="sp-body-semibold" className="w-[65px]" />
            <Skeleton textStyle="sp-caption" className="w-[60px]" />
          </div>
        </div>
        <div className="flex items-center gap-xs">
          <BadgeSkeleton size="sm" className="w-[50px]" />
          <ButtonSkeleton size="icon-xs" className="shrink-0" />
        </div>
      </TableCardRow>
      <TableCardRow className="gap-sm">
        <div className="min-w-0 flex-1"><Skeleton textStyle="sp-body-medium" className="w-3/4" /><Skeleton textStyle="sp-caption" /></div>
        <Skeleton textStyle="sp-body-semibold" className="w-[55px] ml-md" />
      </TableCardRow>
      <TableCardRow className="sp-caption text-muted-foreground gap-sm">
        <Skeleton textStyle="sp-caption" className="w-[100px]" />
        <Skeleton textStyle="sp-caption" className="w-[90px]" />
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
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[50px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[65px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[45px]" /></TableHead>
                  <TableHead className="text-right"><Skeleton textStyle="sp-caption" className="w-[50px] ml-auto" /></TableHead>
                  <TableHead className="text-right"><Skeleton textStyle="sp-caption" className="w-[35px] ml-auto" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[45px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[30px]" /></TableHead>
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
      <TableCell><div className="flex flex-col min-w-0"><Skeleton textStyle="sp-body-semibold" className="w-[70px]" /><Skeleton textStyle="sp-caption" className="w-[60px]" /></div></TableCell>
      <TableCell><div className="flex flex-col min-w-0"><Skeleton textStyle="sp-body-semibold" className="w-[110px]" /><Skeleton textStyle="sp-caption" className="w-[150px]" /></div></TableCell>
      <TableCell><BadgeSkeleton size="sm" className="w-[55px]" /></TableCell>
      <TableCell className="text-right"><Skeleton textStyle="sp-body" className="w-[55px] ml-auto" /></TableCell>
      <TableCell className="text-right"><Skeleton textStyle="sp-body-semibold" className="w-[55px] ml-auto" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[75px]" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[75px]" /></TableCell>
      <TableCell className="text-right"><ButtonSkeleton size="icon-xs" /></TableCell>
    </TableRow>
  )
}

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */

const statusConfig: Record<Invoice["status"], { label: string; badgeVariant: "success" | "warning" | "destructive" | "secondary" }> = {
  paid: {
    label: "Paid",
    badgeVariant: "success",
  },
  pending: {
    label: "Pending",
    badgeVariant: "warning",
  },
  overdue: {
    label: "Overdue",
    badgeVariant: "destructive",
  },
  cancelled: {
    label: "Cancelled",
    badgeVariant: "secondary",
  },
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function InvoicesPage() {
  const [loading, setLoading] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<"online" | "offline">("online")
  const [refreshing, setRefreshing] = useState(false)
  const [search, setSearch] = useState("")
  const [statusTab, setStatusTab] = useState("all")
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [page, setPage] = useState(1)
  const [detailSheet, setDetailSheet] = useState<string | null>(null)
  const [editSheet, setEditSheet] = useState<string | null>(null)
  const [editStatus, setEditStatus] = useState<string>("")
  const [editDueDate, setEditDueDate] = useState("")
  const [saving, setSaving] = useState(false)
  const [cancelTarget, setCancelTarget] = useState<Invoice | null>(null)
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

  // Clear selection on filter/page change
  useEffect(() => { setSelected(new Set()) }, [search, statusTab, page])

  // Filter
  const filtered = useMemo(() => {
    return invoices.filter((inv) => {
      if (search) {
        const q = search.toLowerCase()
        if (!inv.id.toLowerCase().includes(q) && !inv.customerName.toLowerCase().includes(q) && !inv.customerEmail.toLowerCase().includes(q) && !inv.orderId.toLowerCase().includes(q)) return false
      }
      if (statusTab !== "all" && inv.status !== statusTab) return false
      return true
    })
  }, [search, statusTab])

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  // Bulk select
  const allSelected = paginated.length > 0 && paginated.every((inv) => selected.has(inv.id))
  function toggleAll() {
    const next = new Set(selected)
    if (allSelected) paginated.forEach((inv) => next.delete(inv.id))
    else paginated.forEach((inv) => next.add(inv.id))
    setSelected(next)
  }
  function toggleOne(id: string) {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id); else next.add(id)
    setSelected(next)
  }

  // KPI
  const totalPaid = invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.total, 0)
  const totalPending = invoices.filter((i) => i.status === "pending").reduce((s, i) => s + i.total, 0)
  const totalOverdue = invoices.filter((i) => i.status === "overdue").reduce((s, i) => s + i.total, 0)
  const totalInvoices = invoices.length

  // Handlers
  const handleRefresh = useCallback(() => {
    setRefreshing(true)
    setTimeout(() => { setRefreshing(false); toast.success("Invoices refreshed") }, 800)
  }, [])

  const openEditSheet = useCallback((invoice: Invoice) => {
    setEditSheet(invoice.id)
    setEditStatus(invoice.status)
    setEditDueDate(invoice.dueDate)
  }, [])

  const handleSaveEdit = useCallback(() => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setEditSheet(null)
      toast.success("Invoice updated")
    }, 800)
  }, [])

  const handleCancelConfirm = useCallback(() => {
    if (!cancelTarget) return
    toast.success(`Invoice ${cancelTarget.id} cancelled`)
    setCancelTarget(null)
  }, [cancelTarget])

  const handleBulkExport = useCallback(() => {
    toast(`Exporting ${selected.size} invoices...`)
    setTimeout(() => { toast.success("Export complete"); setSelected(new Set()) }, 800)
  }, [selected.size])

  const handleBulkCancel = useCallback(() => {
    toast.success(`${selected.size} invoice${selected.size > 1 ? "s" : ""} cancelled`)
    setSelected(new Set())
  }, [selected.size])

  const detailInvoice = detailSheet ? invoices.find((i) => i.id === detailSheet) : null
  const editInvoice = editSheet ? invoices.find((i) => i.id === editSheet) : null

  if (loading) return <InvoicesSkeleton />

  const InvoiceActions = ({ invoice }: { invoice: Invoice }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground" aria-label="More options">
          <MoreHorizontal className="size-[14px]" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setDetailSheet(invoice.id)}>
          <Eye className="size-[14px]" /> View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => openEditSheet(invoice)}>
          <Pencil className="size-[14px]" /> Edit Invoice
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => { toast(`Downloading ${invoice.id}...`); setTimeout(() => toast.success("Invoice downloaded"), 800) }}>
          <Download className="size-[14px]" /> Download PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => { toast("Preparing print view..."); setTimeout(() => toast.success("Print dialog opened"), 600) }}>
          <Printer className="size-[14px]" /> Print
        </DropdownMenuItem>
        {invoice.status !== "cancelled" && invoice.status !== "paid" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => setCancelTarget(invoice)}>
              <XCircle className="size-[14px]" /> Cancel Invoice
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
            <h1 className="sp-h3 text-foreground">Invoices</h1>
          </div>
          <div className="flex gap-sm shrink-0">
            <Button variant="outline" className="hidden sm:flex" onClick={() => { toast("Exporting all invoices..."); setTimeout(() => toast.success("Export complete"), 1200) }}>
              <Download className="mr-xs size-[14px]" /> Export
            </Button>
            <Button onClick={() => toast.success("New invoice form coming soon")}>
              <FileText className="mr-xs size-[14px]" /> <span className="hidden sm:inline">New Invoice</span><span className="sm:hidden">New</span>
            </Button>
          </div>
        </div>

        {/* KPI summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg stagger-children">
          <Card className="h-full"><Widget content="kpi-invoices-total" parent="card" position="Invoices" overrideValue={String(totalInvoices)} /></Card>
          <Card className="h-full"><Widget content="kpi-invoices-paid" parent="card" position="Invoices" overrideValue={`$${(totalPaid / 1_000).toFixed(1)}K`} /></Card>
          <Card className="h-full"><Widget content="kpi-invoices-pending" parent="card" position="Invoices" overrideValue={`$${(totalPending / 1_000).toFixed(1)}K`} /></Card>
          <Card className="h-full"><Widget content="kpi-invoices-overdue" parent="card" position="Invoices" overrideValue={`$${(totalOverdue / 1_000).toFixed(1)}K`} /></Card>
        </div>

        {/* Invoices table card */}
        <Card size="none" className="h-full"><Widget content="invoices-table" parent="card" position="Invoices">
          {/* Card header */}
          <div className="relative p-md pb-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-md">
              <div className="flex-1 flex items-center gap-md">
                <div>
                  <h3 className="sp-h4 text-foreground">All Invoices</h3>
                  <p className="sp-caption text-muted-foreground mt-3xs">{filtered.length} invoices found</p>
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
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              {/* Desktop: Pill tabs */}
              <Tabs value={statusTab} onValueChange={(v) => { setStatusTab(v); setPage(1) }}>
                <TabsList className="rounded-full hidden sm:inline-flex">
                  <TabsTrigger value="all" className="rounded-full">All</TabsTrigger>
                  <TabsTrigger value="paid" className="rounded-full">Paid</TabsTrigger>
                  <TabsTrigger value="pending" className="rounded-full">Pending</TabsTrigger>
                  <TabsTrigger value="overdue" className="rounded-full">Overdue</TabsTrigger>
                  <TabsTrigger value="cancelled" className="rounded-full">Cancelled</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            {/* Bulk action overlay */}
            {selected.size > 0 && (
              <div className="absolute inset-0 flex items-center gap-sm px-xl bg-background rounded-t-2xl">
                <p className="sp-body-semibold text-primary flex-1">{selected.size} invoice{selected.size > 1 ? "s" : ""} selected</p>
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

          {/* Search */}
          <div className="flex items-stretch gap-sm px-md py-lg flex-col sm:flex-row sm:items-center">
            <SearchBox
              variant="square"
              placeholder="Search by invoice ID, order ID, customer or email..."
              value={search}
              onChange={(v) => { setSearch(v); setPage(1) }}
              aria-label="Search"
              className="flex-1"
            />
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
                        <div className="flex items-center gap-xs">
                          <Skeleton textStyle="sp-body-semibold" className="w-[65px]" />
                          <Skeleton textStyle="sp-caption" className="w-[60px]" />
                        </div>
                      </div>
                      <div className="flex items-center gap-xs">
                        <BadgeSkeleton size="sm" className="w-[50px]" />
                        <ButtonSkeleton size="icon-xs" className="shrink-0" />
                      </div>
                    </TableCardRow>
                    <TableCardRow className="gap-sm">
                      <div className="min-w-0 flex-1"><Skeleton textStyle="sp-body-medium" className="w-3/4" /><Skeleton textStyle="sp-caption" /></div>
                      <Skeleton textStyle="sp-body-semibold" className="w-[55px] ml-md" />
                    </TableCardRow>
                    <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                      <Skeleton textStyle="sp-caption" className="w-[100px]" />
                      <Skeleton textStyle="sp-caption" className="w-[90px]" />
                    </TableCardRow>
                  </TableCard>
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <EmptyState icon={FileText} title="No invoices found" description="Try adjusting your filters or search terms." />
            ) : (
              <div className="flex flex-col gap-sm">
                {paginated.map((invoice) => (
                  <TableCard key={invoice.id} onClick={() => setDetailSheet(invoice.id)} className={selected.has(invoice.id) ? "border-primary/30 bg-primary-10" : undefined}>
                    <TableCardRow className="gap-sm">
                      <div className="flex items-center gap-xs min-w-0">
                        <Checkbox checked={selected.has(invoice.id)} onCheckedChange={() => toggleOne(invoice.id)} aria-label={`Select ${invoice.id}`} className="shrink-0" onClick={(e) => e.stopPropagation()} />
                        <div>
                          <span className="sp-body-semibold text-primary">{invoice.id}</span>
                          <span className="sp-caption text-muted-foreground ml-xs">{invoice.orderId}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-xs" onClick={(e) => e.stopPropagation()}>
                        <Badge variant={statusConfig[invoice.status].badgeVariant} level="secondary" size="sm">{statusConfig[invoice.status].label}</Badge>
                        <InvoiceActions invoice={invoice} />
                      </div>
                    </TableCardRow>
                    <TableCardRow className="gap-sm">
                      <div className="min-w-0 flex-1">
                        <p className="sp-body-medium text-foreground truncate">{invoice.customerName}</p>
                        <p className="sp-caption text-muted-foreground truncate">{invoice.customerEmail}</p>
                      </div>
                      <p className="sp-body-semibold text-foreground ml-md">${invoice.total.toFixed(2)}</p>
                    </TableCardRow>
                    <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                      <span>Issued {invoice.issuedAt}</span>
                      <span>Due {invoice.dueDate}</span>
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
                  <TableHead className="sp-label w-[12%]">Invoice</TableHead>
                  <TableHead className="sp-label w-[22%]">Customer</TableHead>
                  <TableHead className="sp-label w-[12%]">Status</TableHead>
                  <TableHead className="sp-label text-right w-[10%]">Amount</TableHead>
                  <TableHead className="sp-label text-right w-[10%]">Total</TableHead>
                  <TableHead className="sp-label w-[12%]">Issued</TableHead>
                  <TableHead className="sp-label w-[12%]">Due</TableHead>
                  <TableHead className="sp-label text-right w-[6%]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {refreshing ? (
                  [...Array(perPage)].map((_, i) => <TableRowSkeleton key={i} />)
                ) : paginated.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="border-0">
                      <EmptyState icon={FileText} title="No invoices found" description="Try adjusting your filters or search terms." />
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((invoice) => (
                    <TableRow key={invoice.id} className="group cursor-pointer" data-state={selected.has(invoice.id) ? "selected" : undefined} onClick={() => setDetailSheet(invoice.id)}>
                      <TableCell className="!py-0 !pr-0 !pl-md" onClick={(e) => e.stopPropagation()}>
                        <Checkbox checked={selected.has(invoice.id)} onCheckedChange={() => toggleOne(invoice.id)} aria-label={`Select ${invoice.id}`} />
                      </TableCell>
                      <TableCell>
                        <span className="sp-body-semibold text-primary">
                          {invoice.id}
                        </span>
                        <p className="sp-caption text-muted-foreground">{invoice.orderId}</p>
                      </TableCell>
                      <TableCell>
                        <div className="min-w-0">
                          <p className="sp-body-semibold text-foreground truncate">{invoice.customerName}</p>
                          <p className="sp-caption text-muted-foreground truncate">{invoice.customerEmail}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusConfig[invoice.status].badgeVariant} level="secondary" size="sm">{statusConfig[invoice.status].label}</Badge>
                      </TableCell>
                      <TableCell className="text-right sp-data text-muted-foreground">
                        ${invoice.amount.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right sp-body-semibold text-foreground">
                        ${invoice.total.toFixed(2)}
                      </TableCell>
                      <TableCell className="sp-caption text-muted-foreground">
                        {invoice.issuedAt}
                      </TableCell>
                      <TableCell className="sp-caption text-muted-foreground">
                        {invoice.dueDate}
                      </TableCell>
                      <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                        <InvoiceActions invoice={invoice} />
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
        </Widget>
        </Card>

        {/* Detail Sheet */}
        <Sheet open={detailSheet !== null} onOpenChange={(open) => !open && setDetailSheet(null)}>
          <SheetContent className="sm:max-w-[520px]">
            {detailInvoice && (
              <WidgetSheet content="invoice-detail" title={detailInvoice.id} description={`Invoice for ${detailInvoice.customerName}`} onCancel={() => setDetailSheet(null)}>
                <div className="flex flex-col gap-lg">
                {/* Status */}
                <Badge variant={statusConfig[detailInvoice.status].badgeVariant} level="secondary" size="sm">{statusConfig[detailInvoice.status].label}</Badge>

                {/* Customer */}
                <div className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
                  <p className="sp-label text-muted-foreground mb-sm">Customer</p>
                  <p className="sp-body-semibold text-foreground">{detailInvoice.customerName}</p>
                  <p className="sp-caption text-muted-foreground">{detailInvoice.customerEmail}</p>
                </div>

                {/* Amounts */}
                <div className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
                  <p className="sp-label text-muted-foreground mb-sm">Breakdown</p>
                  <div className="flex flex-col gap-xs">
                    <div className="flex items-center gap-sm">
                      <span className="sp-body text-muted-foreground flex-1">Amount</span>
                      <span className="sp-body text-foreground">${detailInvoice.amount.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center gap-sm">
                      <span className="sp-body text-muted-foreground flex-1">Tax</span>
                      <span className="sp-body text-foreground">${detailInvoice.tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-border pt-xs mt-xs flex items-center gap-sm">
                      <span className="sp-body-semibold text-foreground flex-1">Total</span>
                      <span className="sp-body-semibold text-foreground">${detailInvoice.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Metadata */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  {[
                    { label: "Order ID", value: detailInvoice.orderId },
                    { label: "Issued At", value: detailInvoice.issuedAt },
                    { label: "Due Date", value: detailInvoice.dueDate },
                    { label: "Paid At", value: detailInvoice.paidAt ?? "—" },
                  ].map((meta) => (
                    <div key={meta.label} className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
                      <p className="sp-caption text-muted-foreground">{meta.label}</p>
                      <p className="sp-body-semibold text-foreground mt-2xs">{meta.value}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-sm pt-lg border-t border-border">
                  <Button variant="outline" onClick={() => { toast(`Downloading ${detailInvoice.id}...`); setTimeout(() => toast.success("Downloaded"), 800) }} className="flex-1">
                    <Download className="size-[13px] mr-xs" /> Download
                  </Button>
                </div>
              </div>
              </WidgetSheet>
            )}
          </SheetContent>
        </Sheet>

        {/* Edit Sheet */}
        <Sheet open={editSheet !== null} onOpenChange={(open) => { if (!saving && !open) setEditSheet(null) }}>
          <SheetContent className="sm:max-w-[480px]">
            {editInvoice && (
              <WidgetSheet content="edit-invoice" title="Edit Invoice" description={`${editInvoice.id} · $${editInvoice.total.toFixed(2)}`} onCancel={() => setEditSheet(null)} onSave={handleSaveEdit} saving={saving}>
                <div className="flex flex-col gap-lg">
                {/* Customer info (read-only) */}
                <div className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
                  <p className="sp-body-semibold text-foreground">{editInvoice.customerName}</p>
                  <p className="sp-caption text-muted-foreground">{editInvoice.customerEmail}</p>
                  <p className="sp-caption text-muted-foreground mt-xs">
                    Order: {editInvoice.orderId} · ${editInvoice.total.toFixed(2)}
                  </p>
                </div>
                <div className="flex flex-col gap-2xs">
                  <Label className="sp-label">Status</Label>
                  <Select value={editStatus} onValueChange={setEditStatus} disabled={saving}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex flex-col gap-2xs">
                  <Label className="sp-label">Due Date</Label>
                  <Input type="date" value={editDueDate} onChange={(e) => setEditDueDate(e.target.value)} disabled={saving} />
                </div>
              </div>
              </WidgetSheet>
            )}
          </SheetContent>
        </Sheet>

        {/* Cancel Confirmation */}
        <AlertDialog open={cancelTarget !== null} onOpenChange={(open) => !open && setCancelTarget(null)}>
          <AlertDialogContent>
            <WidgetAlertDialog content="cancel-invoice" onAction={handleCancelConfirm}>
              This will cancel invoice <span className="font-medium text-foreground">{cancelTarget?.id}</span> for {cancelTarget?.customerName} (${cancelTarget?.total?.toFixed(2)}). This action cannot be undone.
            </WidgetAlertDialog>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </TooltipProvider>
  )
}

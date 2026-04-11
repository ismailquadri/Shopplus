import { useState, useEffect, useCallback } from "react"
import {
  Download,
  FileText,
  Search,
  MoreHorizontal,
  RefreshCw,
  WifiOff,
  Eye,
  Share2,
  Trash2,
  CheckCircle2,
  Clock,
  CalendarClock,
  Plus,
  Loader2,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Thumbnail } from "@/components/ui/thumbnail"
import { Widget, WidgetSheet, WidgetDialog, WidgetAlertDialog } from "@/components/ui/widget"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { ButtonSkeleton } from "@/components/ui/button"
import { BadgeSkeleton } from "@/components/ui/badge"
import { ThumbnailSkeleton } from "@/components/ui/thumbnail"
import { TabsListSkeleton } from "@/components/ui/tabs"
import { SelectSkeleton } from "@/components/ui/select"
import { PaginationSkeleton } from "@/components/ui/pagination"
import { SearchBoxSkeleton } from "@/components/ui/search-box"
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { TooltipProvider } from "@/components/ui/tooltip"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { toast } from "sonner"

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

function ReportsSkeleton() {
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
      <TableCardRow className="items-start gap-sm">
        <div className="min-w-0 flex-1">
          <Skeleton textStyle="sp-body-semibold" className="w-3/4" />
          <Skeleton textStyle="sp-caption" className="w-[70px] mt-3xs" />
        </div>
        <BadgeSkeleton size="sm" className="w-[65px]" />
        <ButtonSkeleton size="icon-xs" />
      </TableCardRow>
      <TableCardRow className="sp-caption text-muted-foreground gap-sm">
        <div className="flex items-center gap-xs"><Skeleton textStyle="sp-caption" className="w-[80px]" /><BadgeSkeleton size="sm" className="w-[35px]" /></div>
        <Skeleton textStyle="sp-caption" className="w-[40px]" />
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
          <div className="flex flex-col sm:flex-row sm:items-center gap-md p-md pb-0">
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
          <div className="px-md py-lg flex items-stretch gap-sm flex-col sm:flex-row sm:items-center">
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
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[40px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[35px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[45px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[35px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[50px]" /></TableHead>
                  <TableHead className="text-right"><Skeleton textStyle="sp-caption" className="w-[30px] ml-auto" /></TableHead>
                  <TableHead className="text-right"><Skeleton textStyle="sp-caption" className="w-[24px] ml-auto" /></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[...Array(8)].map((_, i) => <TableRowSkeleton key={i} />)}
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
      <TableCell><div className="flex flex-col"><Skeleton textStyle="sp-body-semibold" className="w-[150px]" /><Skeleton textStyle="sp-caption" className="w-[60px]" /></div></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[60px]" /></TableCell>
      <TableCell><BadgeSkeleton size="sm" className="w-[65px]" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[80px]" /></TableCell>
      <TableCell><BadgeSkeleton size="sm" className="w-[40px]" /></TableCell>
      <TableCell className="text-right"><Skeleton textStyle="sp-caption" className="w-[40px] ml-auto" /></TableCell>
      <TableCell className="text-right"><ButtonSkeleton size="icon-xs" /></TableCell>
    </TableRow>
  )
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface Report {
  id: string
  name: string
  type: "revenue" | "customers" | "products" | "channels"
  status: "completed" | "processing" | "scheduled"
  date: string
  size: string
  format: "PDF" | "CSV" | "Excel"
  createdBy: string
}

const reports: Report[] = [
  { id: "RPT-001", name: "Monthly Revenue Summary", type: "revenue", status: "completed", date: "Feb 28, 2026", size: "2.4 MB", format: "PDF", createdBy: "Linh Nguyen" },
  { id: "RPT-002", name: "Customer Growth Analysis", type: "customers", status: "completed", date: "Feb 27, 2026", size: "1.8 MB", format: "CSV", createdBy: "Tùng Trần" },
  { id: "RPT-003", name: "Product Performance Q4", type: "products", status: "completed", date: "Feb 25, 2026", size: "3.1 MB", format: "PDF", createdBy: "Hà Phạm" },
  { id: "RPT-004", name: "Churn Rate Report", type: "customers", status: "processing", date: "Feb 28, 2026", size: "—", format: "Excel", createdBy: "Linh Nguyen" },
  { id: "RPT-005", name: "Revenue by Region", type: "revenue", status: "completed", date: "Feb 24, 2026", size: "4.2 MB", format: "Excel", createdBy: "Tùng Trần" },
  { id: "RPT-006", name: "New Customer Onboarding", type: "customers", status: "completed", date: "Feb 23, 2026", size: "1.1 MB", format: "PDF", createdBy: "Hà Phạm" },
  { id: "RPT-007", name: "Top Products Monthly", type: "products", status: "scheduled", date: "Mar 1, 2026", size: "—", format: "PDF", createdBy: "Linh Nguyen" },
  { id: "RPT-008", name: "Annual Revenue Overview", type: "revenue", status: "completed", date: "Feb 20, 2026", size: "5.6 MB", format: "PDF", createdBy: "Tùng Trần" },
  { id: "RPT-009", name: "Customer Retention Cohort", type: "customers", status: "completed", date: "Feb 18, 2026", size: "2.9 MB", format: "CSV", createdBy: "Hà Phạm" },
  { id: "RPT-010", name: "Inventory Status", type: "products", status: "completed", date: "Feb 15, 2026", size: "1.5 MB", format: "Excel", createdBy: "Linh Nguyen" },
  { id: "RPT-011", name: "MRR Breakdown", type: "revenue", status: "completed", date: "Feb 14, 2026", size: "2.0 MB", format: "CSV", createdBy: "Tùng Trần" },
  { id: "RPT-012", name: "Customer Segmentation", type: "customers", status: "completed", date: "Feb 12, 2026", size: "3.4 MB", format: "PDF", createdBy: "Hà Phạm" },
  { id: "RPT-013", name: "Channel ROAS Analysis", type: "channels", status: "completed", date: "Feb 10, 2026", size: "1.7 MB", format: "PDF", createdBy: "Tùng Trần" },
  { id: "RPT-014", name: "Traffic Sources Breakdown", type: "channels", status: "completed", date: "Feb 8, 2026", size: "2.3 MB", format: "Excel", createdBy: "Linh Nguyen" },
  { id: "RPT-015", name: "Ad Spend vs Revenue", type: "channels", status: "processing", date: "Feb 28, 2026", size: "—", format: "CSV", createdBy: "Tùng Trần" },
  { id: "RPT-016", name: "Social Media Performance", type: "channels", status: "scheduled", date: "Mar 3, 2026", size: "—", format: "PDF", createdBy: "Hà Phạm" },
]

const typeConfig: Record<string, { label: string; color: string; dotColor: string }> = {
  revenue: { label: "Revenue", color: "text-chart-1", dotColor: "bg-chart-1" },
  customers: { label: "Customers", color: "text-chart-7", dotColor: "bg-chart-7" },
  products: { label: "Products", color: "text-chart-3", dotColor: "bg-chart-3" },
  channels: { label: "Channels", color: "text-chart-8", dotColor: "bg-chart-8" },
}

const statusConfig: Record<string, { label: string; dotClass: string; badgeVariant: "success" | "warning" | "emphasis" | "default" }> = {
  completed: {
    label: "Completed",
    dotClass: "bg-success",
    badgeVariant: "success",
  },
  processing: {
    label: "Processing",
    dotClass: "bg-warning animate-pulse",
    badgeVariant: "warning",
  },
  scheduled: {
    label: "Scheduled",
    dotClass: "bg-muted-foreground",
    badgeVariant: "emphasis",
  },
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ReportsPage() {
  const [loading, setLoading] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<"online" | "offline">("online")
  const [tab, setTab] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [detailSheet, setDetailSheet] = useState<string | null>(null)
  const [generateDialog, setGenerateDialog] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [genType, setGenType] = useState("revenue")
  const [genRange, setGenRange] = useState("30d")
  const [genFormat, setGenFormat] = useState("PDF")
  const [refreshing, setRefreshing] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Report | null>(null)
  const perPage = 8

  // Loading simulation
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(t)
  }, [])

  // Network detection
  useEffect(() => {
    const goOnline = () => { setConnectionStatus("online"); toast.success("Connection restored") }
    const goOffline = () => { setConnectionStatus("offline"); toast.error("You are offline") }
    window.addEventListener("online", goOnline)
    window.addEventListener("offline", goOffline)
    if (!navigator.onLine) setConnectionStatus("offline")
    return () => { window.removeEventListener("online", goOnline); window.removeEventListener("offline", goOffline) }
  }, [])

  // Filtering
  const filtered = reports.filter((r) => {
    if (tab !== "all" && r.type !== tab) return false
    if (statusFilter !== "all" && r.status !== statusFilter) return false
    if (search && !r.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  // KPI counts
  const totalCount = reports.length
  const completedCount = reports.filter((r) => r.status === "completed").length
  const processingCount = reports.filter((r) => r.status === "processing").length
  const scheduledCount = reports.filter((r) => r.status === "scheduled").length

  // Handlers
  const handleDownload = useCallback((report: Report) => {
    toast(`Downloading ${report.name}...`)
    setTimeout(() => toast.success(`${report.name} downloaded`), 800)
  }, [])

  const handleShare = useCallback((report: Report) => {
    navigator.clipboard.writeText(`https://app.shoppulse.io/reports/${report.id}`)
    toast.success("Report link copied to clipboard")
  }, [])

  const handleDeleteConfirm = useCallback(() => {
    if (!deleteTarget) return
    toast.success(`${deleteTarget.name} deleted`)
    setDeleteTarget(null)
  }, [deleteTarget])

  const handleExportAll = useCallback(() => {
    toast("Exporting all reports...")
    setTimeout(() => toast.success("All reports exported"), 1200)
  }, [])

  const handleRefresh = useCallback(() => {
    setRefreshing(true)
    setTimeout(() => { setRefreshing(false); toast.success("Reports refreshed") }, 800)
  }, [])

  const handleGenerate = useCallback(() => {
    setGenerating(true)
    setTimeout(() => {
      setGenerating(false)
      setGenerateDialog(false)
      toast.success("Report generated successfully")
      setGenType("revenue")
      setGenRange("30d")
      setGenFormat("PDF")
    }, 1500)
  }, [])

  // Detail sheet report
  const detailReport = detailSheet ? reports.find((r) => r.id === detailSheet) : null

  if (loading) return <ReportsSkeleton />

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
            <p className="sp-caption text-muted-foreground">Dashboard</p>
            <h1 className="sp-h3 text-foreground">Reports</h1>
          </div>
          <div className="flex gap-sm shrink-0">
            <Button variant="outline" onClick={handleExportAll}>
              <Download className="mr-xs size-[14px]" />
              <span className="hidden sm:inline">Export All</span>
              <span className="sm:hidden">Export</span>
            </Button>
            <Button onClick={() => setGenerateDialog(true)}>
              <Plus className="mr-xs size-[14px]" />
              <span className="hidden sm:inline">Generate Report</span>
              <span className="sm:hidden">Generate</span>
            </Button>
          </div>
        </div>

        {/* KPI summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg stagger-children">
          <Card className="h-full"><Widget content="kpi-total-reports" parent="card" position="Reports" overrideValue={String(totalCount)} /></Card>
          <Card className="h-full"><Widget content="kpi-completed" parent="card" position="Reports" overrideValue={String(completedCount)} /></Card>
          <Card className="h-full"><Widget content="kpi-processing" parent="card" position="Reports" overrideValue={String(processingCount)} /></Card>
          <Card className="h-full"><Widget content="kpi-scheduled" parent="card" position="Reports" overrideValue={String(scheduledCount)} /></Card>
        </div>

        {/* Reports table card */}
        <Card size="none" className="h-full"><Widget content="reports-table" parent="card" position="Reports">
          {/* Card header: Title (left) + Tabs (right) */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-md p-md pb-0">
            <div className="flex-1 flex items-center gap-md">
              <div>
                <h3 className="sp-h4 text-foreground">All Reports</h3>
                <p className="sp-caption text-muted-foreground mt-3xs">{filtered.length} reports found</p>
              </div>
              <Button
                variant="ghost"
                size="icon-xs"
                className="text-muted-foreground hover:text-muted-foreground"
                onClick={handleRefresh}
                aria-label="Refresh"
              >
                <RefreshCw className={`size-[13px] ${refreshing ? "animate-spin" : ""}`} />
              </Button>
            </div>
            {/* Mobile: Select dropdown */}
            <Select value={tab} onValueChange={(v) => { setTab(v); setPage(1) }}>
              <SelectTrigger className="sm:hidden w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="revenue">Revenue</SelectItem>
                <SelectItem value="customers">Customers</SelectItem>
                <SelectItem value="products">Products</SelectItem>
                <SelectItem value="channels">Channels</SelectItem>
              </SelectContent>
            </Select>
            {/* Desktop: Pill tabs */}
            <Tabs value={tab} onValueChange={(v) => { setTab(v); setPage(1) }}>
              <TabsList variant="pill" className="hidden sm:inline-flex">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="revenue">Revenue</TabsTrigger>
                <TabsTrigger value="customers">Customers</TabsTrigger>
                <TabsTrigger value="products">Products</TabsTrigger>
                <TabsTrigger value="channels">Channels</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Search + Status filter */}
          <div className="px-md py-lg flex items-stretch gap-sm flex-col sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-md top-1/2 -translate-y-1/2 size-[14px] text-muted-foreground" />
              <Input
                placeholder="Search reports..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1) }}
                className="pl-2xl"
                aria-label="Search"
              />
            </div>
            <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1) }}>
              <SelectTrigger className="w-full sm:w-auto">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mobile card list — below md */}
          <div className="md:hidden p-md">
            {refreshing ? (
              <div className="flex flex-col gap-sm">
                {[...Array(3)].map((_, i) => (
                  <TableCard key={i}>
                    <TableCardRow className="items-start gap-sm">
                      <div className="min-w-0 flex-1">
                        <Skeleton textStyle="sp-body-semibold" className="w-3/4" />
                        <Skeleton textStyle="sp-caption" className="w-[70px] mt-3xs" />
                      </div>
                      <BadgeSkeleton size="sm" className="w-[65px]" />
                      <ButtonSkeleton size="icon-xs" />
                    </TableCardRow>
                    <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                      <div className="flex items-center gap-xs"><Skeleton textStyle="sp-caption" className="w-[80px]" /><BadgeSkeleton size="sm" className="w-[35px]" /></div>
                      <Skeleton textStyle="sp-caption" className="w-[40px]" />
                    </TableCardRow>
                  </TableCard>
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <EmptyState icon={FileText} title="No reports found" description="Try adjusting your filters or generate a new report." />
            ) : (
              <div className="flex flex-col gap-sm">
                {paginated.map((report) => {
                  const type = typeConfig[report.type]
                  const status = statusConfig[report.status]
                  return (
                    <TableCard key={report.id} onClick={() => setDetailSheet(report.id)}>
                      <TableCardRow className="items-start gap-sm">
                        <div className="min-w-0 flex-1">
                          <p className="sp-body-semibold text-foreground truncate">{report.name}</p>
                          <span className={`inline-flex items-center gap-xs sp-caption mt-3xs ${type.color}`}>
                            <span className={`size-[5px] rounded-full ${type.dotColor}`} />
                            {type.label}
                          </span>
                        </div>
                        <Badge variant={status.badgeVariant} level="secondary" size="sm">{status.label}</Badge>
                        <Button variant="ghost" size="icon-xs" className="text-muted-foreground shrink-0" onClick={(e) => { e.stopPropagation(); setDetailSheet(report.id) }}><MoreHorizontal className="size-[14px]" /></Button>
                      </TableCardRow>
                      <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                        <span>{report.date} · <Badge variant="outline" size="sm">{report.format}</Badge></span>
                        <span>{report.size}</span>
                      </TableCardRow>
                    </TableCard>
                  )
                })}
              </div>
            )}
          </div>

          {/* Table — md and above */}
          <div className="hidden md:block">
            <Table className="table-fixed min-w-[700px]">
              <TableHeader>
                <TableRow>
                  <TableHead className="sp-label w-[30%]">Name</TableHead>
                  <TableHead className="sp-label w-[13%]">Type</TableHead>
                  <TableHead className="sp-label w-[14%]">Status</TableHead>
                  <TableHead className="sp-label w-[14%]">Date</TableHead>
                  <TableHead className="sp-label w-[10%]">Format</TableHead>
                  <TableHead className="sp-label text-right w-[10%]">Size</TableHead>
                  <TableHead className="sp-label text-right w-[9%]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {refreshing ? (
                  [...Array(perPage)].map((_, i) => <TableRowSkeleton key={i} />)
                ) : paginated.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="border-0">
                      <EmptyState
                        icon={FileText}
                        title="No reports found"
                        description="Try adjusting your filters or generate a new report."
                      />
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((report) => {
                    const type = typeConfig[report.type]
                    const status = statusConfig[report.status]
                    return (
                      <TableRow key={report.id} className="group cursor-pointer" onClick={() => setDetailSheet(report.id)}>
                        <TableCell>
                          <span className="sp-body-semibold text-foreground">
                            {report.name}
                          </span>
                          <p className="sp-caption text-muted-foreground mt-3xs">{report.id}</p>
                        </TableCell>
                        <TableCell>
                          <span className={`inline-flex items-center gap-xs sp-caption ${type.color}`}>
                            <span className={`size-[6px] rounded-full ${type.dotColor}`} />
                            {type.label}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant={status.badgeVariant} level="secondary" size="sm">{status.label}</Badge>
                        </TableCell>
                        <TableCell className="sp-caption text-muted-foreground">{report.date}</TableCell>
                        <TableCell>
                          <Badge variant="outline" size="sm">{report.format}</Badge>
                        </TableCell>
                        <TableCell className="text-right sp-caption text-muted-foreground">{report.size}</TableCell>
                        <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon-xs"
                                className="text-muted-foreground hover:text-muted-foreground"
                                aria-label="More options"
                              >
                                <MoreHorizontal className="size-[14px]" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => setDetailSheet(report.id)}>
                                <Eye className="size-[14px]" /> Preview
                              </DropdownMenuItem>
                              {report.status === "completed" && (
                                <DropdownMenuItem onClick={() => handleDownload(report)}>
                                  <Download className="size-[14px]" /> Download
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem onClick={() => handleShare(report)}>
                                <Share2 className="size-[14px]" /> Share
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => setDeleteTarget(report)}>
                                <Trash2 className="size-[14px]" /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    )
                  })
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
                    {Array.from({ length: totalPages }, (_, i) => (
                      <PaginationItem key={i}>
                        <PaginationLink
                          isActive={page === i + 1}
                          onClick={() => setPage(i + 1)}
                          className="cursor-pointer"
                        >
                          {i + 1}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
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

        {/* Report Detail Sheet */}
        <Sheet open={detailSheet !== null} onOpenChange={(open) => !open && setDetailSheet(null)}>
          <SheetContent className="sm:max-w-[480px]">
            {detailReport && (
              <WidgetSheet content="report-detail" title={detailReport.name} description={`${detailReport.id} · Generated ${detailReport.date}`} onCancel={() => setDetailSheet(null)}>
                <div className="flex flex-col gap-lg">
                {/* Status + Type */}
                <div className="flex items-center gap-sm">
                  {(() => {
                    const status = statusConfig[detailReport.status]
                    return <Badge variant={status.badgeVariant} level="secondary" size="sm">{status.label}</Badge>
                  })()}
                  {(() => {
                    const type = typeConfig[detailReport.type]
                    return (
                      <span className={`inline-flex items-center gap-xs sp-caption ${type.color}`}>
                        <span className={`size-[6px] rounded-full ${type.dotColor}`} />
                        {type.label}
                      </span>
                    )
                  })()}
                </div>

                {/* Metadata grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  {[
                    { label: "Created", value: detailReport.date },
                    { label: "Created by", value: detailReport.createdBy },
                    { label: "Format", value: detailReport.format },
                    { label: "Size", value: detailReport.size },
                  ].map((meta) => (
                    <div key={meta.label} className="rounded-xl bg-surface-raised p-lg">
                      <p className="sp-caption text-muted-foreground">{meta.label}</p>
                      <p className="sp-body-semibold text-foreground mt-2xs">{meta.value}</p>
                    </div>
                  ))}
                </div>

                {/* Preview placeholder */}
                <div className="rounded-xl border border-border bg-surface-inset h-[200px] flex items-center justify-center">
                  <div className="flex flex-col items-center gap-sm text-muted-foreground">
                    <FileText className="size-[32px]" />
                    <p className="sp-caption">Report preview</p>
                  </div>
                </div>

                {detailReport.status === "processing" && (
                  <div className="flex flex-col gap-md p-lg rounded-xl bg-warning-subtle border border-warning-border">
                    <div className="flex items-center gap-sm">
                      <Loader2 className="size-[16px] text-warning animate-spin" />
                      <p className="sp-body-medium text-warning-subtle-foreground flex-1">Generating report...</p>
                      <span className="sp-caption text-warning-subtle-foreground">67%</span>
                    </div>
                    <Progress value={67} className="h-[4px]" />
                  </div>
                )}

                {detailReport.status === "scheduled" && (
                  <div className="flex items-center gap-sm p-lg rounded-xl bg-surface-inset border border-border">
                    <CalendarClock className="size-[16px] text-muted-foreground" />
                    <p className="sp-body-medium text-muted-foreground">Scheduled for {detailReport.date}</p>
                  </div>
                )}
              </div>
              {detailReport.status === "completed" && (
                <div className="flex items-center gap-sm pt-lg border-t border-border">
                  <Button variant="outline" onClick={() => setDetailSheet(null)} className="flex-1">Close</Button>
                  <Button onClick={() => {
                    toast(`Downloading ${detailReport.name}...`)
                    setTimeout(() => toast.success(`Downloaded`), 800)
                  }} className="flex-1">
                    <Download className="size-[13px] mr-xs" /> Download
                  </Button>
                </div>
              )}
              </WidgetSheet>
            )}
          </SheetContent>
        </Sheet>

        {/* Delete Confirmation */}
        <AlertDialog open={deleteTarget !== null} onOpenChange={(open) => !open && setDeleteTarget(null)}>
          <AlertDialogContent>
            <WidgetAlertDialog content="delete-report" onAction={handleDeleteConfirm}>
              This will permanently delete <span className="font-medium text-foreground">{deleteTarget?.name}</span>. This action cannot be undone.
            </WidgetAlertDialog>
          </AlertDialogContent>
        </AlertDialog>

        {/* Generate Report Dialog */}
        <Dialog open={generateDialog} onOpenChange={(open) => { if (!generating) setGenerateDialog(open) }}>
          <DialogContent>
            <WidgetDialog content="generate-report" onCancel={() => setGenerateDialog(false)} onSave={handleGenerate} saving={generating}>
              <div className="flex flex-col gap-lg pt-md">
              <div className="flex flex-col gap-2xs">
                <Label className="sp-label">Report Type</Label>
                <Select value={genType} onValueChange={setGenType} disabled={generating}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="revenue">Revenue</SelectItem>
                    <SelectItem value="customers">Customers</SelectItem>
                    <SelectItem value="products">Products</SelectItem>
                    <SelectItem value="channels">Channels</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2xs">
                <Label className="sp-label">Date Range</Label>
                <Select value={genRange} onValueChange={setGenRange} disabled={generating}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="14d">Last 14 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                    <SelectItem value="year">This Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2xs">
                <Label className="sp-label">Format</Label>
                <Select value={genFormat} onValueChange={setGenFormat} disabled={generating}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PDF">PDF</SelectItem>
                    <SelectItem value="CSV">CSV</SelectItem>
                    <SelectItem value="Excel">Excel</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              </div>
            </WidgetDialog>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  )
}

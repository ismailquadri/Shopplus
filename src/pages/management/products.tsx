import { useState, useEffect, useCallback, useMemo } from "react"
import { cn } from "@/lib/utils"
import {
  Plus,
  LayoutGrid,
  List,
  MoreHorizontal,
  Star,
  RefreshCw,
  WifiOff,
  Loader2,
  Package,
  DollarSign,
  TrendingUp,
  Eye,
  Pencil,
  Trash2,
  Copy,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import { Button, ButtonSkeleton } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SearchBox, SearchBoxSkeleton } from "@/components/ui/search-box"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { Thumbnail, ThumbnailSkeleton } from "@/components/ui/thumbnail"
import { Widget, WidgetSheet, WidgetDialog, WidgetAlertDialog } from "@/components/ui/widget"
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
} from "@/components/ui/dialog"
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
} from "@/components/ui/pagination"
import { Checkbox, CheckboxSkeleton } from "@/components/ui/checkbox"
import { TooltipProvider } from "@/components/ui/tooltip"
import { TabsListSkeleton } from "@/components/ui/tabs"
import { SelectSkeleton } from "@/components/ui/select"
import { PaginationSkeleton } from "@/components/ui/pagination"
import { Badge, BadgeDot, BadgeSkeleton } from "@/components/ui/badge"
import { toast } from "sonner"

import { products, type Product } from "@/data/products"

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

function ProductsSkeleton() {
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
        <div className="flex items-center gap-sm min-w-0 flex-1">
          <CheckboxSkeleton showLabel={false} className="shrink-0" />
          <ThumbnailSkeleton size="default" shape="square" />
          <Skeleton textStyle="sp-body-semibold" className="w-[120px]" />
        </div>
        <div className="flex items-center gap-xs">
          <BadgeSkeleton size="sm" className="w-[55px]" />
          <ButtonSkeleton size="icon-xs" className="shrink-0" />
        </div>
      </TableCardRow>
      <TableCardRow className="sp-caption text-muted-foreground gap-sm">
        <Skeleton textStyle="sp-caption" className="w-[50px]" />
        <Skeleton textStyle="sp-caption" className="w-[35px]" />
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
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-md p-md pb-0">
            <div className="flex-1 flex items-center gap-md">
              <div>
                <Skeleton textStyle="sp-h4" className="w-[120px]" />
                <Skeleton textStyle="sp-caption" className="w-[90px] mt-3xs" />
              </div>
              <ButtonSkeleton size="icon-xs" />
            </div>
            <div className="flex items-center gap-md">
              <SelectSkeleton className="sm:hidden w-full" />
              <TabsListSkeleton variant="pill" className="hidden sm:inline-flex" />
              <div className="flex items-center gap-3xs border border-border rounded-lg p-3xs">
                <ButtonSkeleton size="icon-sm" />
                <ButtonSkeleton size="icon-sm" />
              </div>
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
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[60px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[35px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[45px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[40px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[45px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[40px]" /></TableHead>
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
      <TableCell><div className="flex-1 flex items-center gap-sm min-w-0"><ThumbnailSkeleton size="default" shape="square" /><div className="flex flex-col min-w-0"><Skeleton textStyle="sp-body-semibold" className="w-[110px]" /><Skeleton textStyle="sp-caption" className="w-[60px]" /></div></div></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[65px]" /></TableCell>
      <TableCell><Skeleton textStyle="sp-body-semibold" className="w-[45px]" /></TableCell>
      <TableCell><BadgeSkeleton size="sm" className="w-[55px]" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[40px]" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[30px]" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[30px]" /></TableCell>
      <TableCell className="text-right"><ButtonSkeleton size="icon-xs" /></TableCell>
    </TableRow>
  )
}

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */

const statusConfig: Record<string, { label: string; badgeVariant: "success" | "warning" | "default" }> = {
  active: {
    label: "Active",
    badgeVariant: "success",
  },
  draft: {
    label: "Draft",
    badgeVariant: "warning",
  },
  archived: {
    label: "Archived",
    badgeVariant: "default",
  },
}

const categoryColors: Record<string, string> = {
  electronics: "text-primary",
  fashion: "text-info",
  accessories: "text-warning",
  sports: "text-destructive",
  home: "text-success",
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ProductsPage() {
  const [loading, setLoading] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<"online" | "offline">("online")
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusTab, setStatusTab] = useState("all")
  const [view, setView] = useState<"grid" | "list">("list")
  const [page, setPage] = useState(1)
  const [refreshing, setRefreshing] = useState(false)
  const [addDialog, setAddDialog] = useState(false)
  const [adding, setAdding] = useState(false)
  const [addName, setAddName] = useState("")
  const [addCategory, setAddCategory] = useState("electronics")
  const [addPrice, setAddPrice] = useState("")
  const [addStock, setAddStock] = useState("")
  const [detailSheet, setDetailSheet] = useState<string | null>(null)
  const [editSheet, setEditSheet] = useState<string | null>(null)
  const [editName, setEditName] = useState("")
  const [editPrice, setEditPrice] = useState("")
  const [editStock, setEditStock] = useState("")
  const [editStatus, setEditStatus] = useState("active")
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const perPage = view === "grid" ? 12 : 10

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

  // Filtering
  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (statusTab !== "all" && p.status !== statusTab) return false
      if (categoryFilter !== "all" && p.category !== categoryFilter) return false
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [search, categoryFilter, statusTab])

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  // Bulk select
  const allSelected = paginated.length > 0 && paginated.every((p) => selected.has(p.id))
  function toggleAll() {
    const next = new Set(selected)
    if (allSelected) paginated.forEach((p) => next.delete(p.id))
    else paginated.forEach((p) => next.add(p.id))
    setSelected(next)
  }
  function toggleOne(id: string) {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id); else next.add(id)
    setSelected(next)
  }

  // KPI
  const totalCount = products.length
  const activeCount = products.filter((p) => p.status === "active").length
  const totalRevenue = products.reduce((sum, p) => sum + p.price * p.sales, 0)
  const avgRating = (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1)

  // Handlers
  const handleRefresh = useCallback(() => {
    setRefreshing(true)
    setTimeout(() => { setRefreshing(false); toast.success("Products refreshed") }, 800)
  }, [])

  const handleAdd = useCallback(() => {
    setAdding(true)
    setTimeout(() => {
      setAdding(false)
      setAddDialog(false)
      toast.success("Product added successfully")
      setAddName("")
      setAddCategory("electronics")
      setAddPrice("")
      setAddStock("")
    }, 1500)
  }, [])

  const handleDuplicate = useCallback((product: Product) => {
    toast.success(`${product.name} duplicated`)
  }, [])

  const handleDeleteConfirm = useCallback(() => {
    if (!deleteTarget) return
    toast.success(`${deleteTarget.name} archived`)
    setDeleteTarget(null)
  }, [deleteTarget])

  const handleBulkExport = useCallback(() => {
    toast(`Exporting ${selected.size} products...`)
    setTimeout(() => { toast.success("Export complete"); setSelected(new Set()) }, 800)
  }, [selected.size])

  const handleBulkArchive = useCallback(() => {
    toast.success(`${selected.size} product${selected.size > 1 ? "s" : ""} archived`)
    setSelected(new Set())
  }, [selected.size])

  const openEditSheet = useCallback((product: Product) => {
    setEditSheet(product.id)
    setEditName(product.name)
    setEditPrice(String(product.price))
    setEditStock(String(product.stock))
    setEditStatus(product.status)
  }, [])

  const handleSaveEdit = useCallback(() => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setEditSheet(null)
      toast.success("Product updated")
    }, 800)
  }, [])

  const detailProduct = detailSheet ? products.find((p) => p.id === detailSheet) : null
  const editProduct = editSheet ? products.find((p) => p.id === editSheet) : null
  const [detailImageIdx, setDetailImageIdx] = useState(0)

  // Reset image index when detail sheet changes
  useEffect(() => { setDetailImageIdx(0) }, [detailSheet])

  if (loading) return <ProductsSkeleton />

  const StatusBadge = ({ status }: { status: string }) => {
    const cfg = statusConfig[status]
    return (
      <Badge variant={cfg.badgeVariant} level="secondary" size="sm">{cfg.label}</Badge>
    )
  }

  const ProductActions = ({ product }: { product: Product }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground" aria-label="More options">
          <MoreHorizontal className="size-[14px]" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setDetailSheet(product.id)}>
          <Eye className="size-[14px]" /> View Details
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => openEditSheet(product)}>
          <Pencil className="size-[14px]" /> Edit
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleDuplicate(product)}>
          <Copy className="size-[14px]" /> Duplicate
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => setDeleteTarget(product)}>
          <Trash2 className="size-[14px]" /> Archive
        </DropdownMenuItem>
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
            <h1 className="sp-h3 text-foreground">Products</h1>
          </div>
          <Button onClick={() => setAddDialog(true)} className="shrink-0">
            <Plus className="mr-xs size-[14px]" />
            <span className="hidden sm:inline">Add Product</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>

        {/* KPI summary cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg stagger-children">
          <Card className="h-full"><Widget content="kpi-products-total" parent="card" position="Products" overrideValue={String(totalCount)} /></Card>
          <Card className="h-full"><Widget content="kpi-products-active" parent="card" position="Products" overrideValue={String(activeCount)} /></Card>
          <Card className="h-full"><Widget content="kpi-products-revenue" parent="card" position="Products" overrideValue={`$${(totalRevenue / 1_000_000).toFixed(1)}M`} /></Card>
          <Card className="h-full"><Widget content="kpi-products-rating" parent="card" position="Products" overrideValue={String(avgRating)} /></Card>
        </div>

        {/* Products card */}
        <Card size="none" className="h-full"><Widget content="products-table" parent="card" position="Products">
          {/* Card header: Title + Refresh (left) | Tabs + View toggle (right) */}
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-md p-md pb-0">
            <div className="flex-1 flex items-center gap-md">
              <div>
                <h3 className="sp-h4 text-foreground">All Products</h3>
                <p className="sp-caption text-muted-foreground mt-3xs">{filtered.length} products found</p>
              </div>
              <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground" onClick={handleRefresh} aria-label="Refresh">
                <RefreshCw className={`size-[13px] ${refreshing ? "animate-spin" : ""}`} />
              </Button>
            </div>
            <div className="flex items-center gap-md">
              {/* Mobile: Select dropdown */}
              <Select value={statusTab} onValueChange={(v) => { setStatusTab(v); setPage(1) }}>
                <SelectTrigger className="sm:hidden w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
              {/* Desktop: Pill tabs */}
              <Tabs value={statusTab} onValueChange={(v) => { setStatusTab(v); setPage(1) }}>
                <TabsList className="rounded-full hidden sm:inline-flex">
                  <TabsTrigger value="all" className="rounded-full">All</TabsTrigger>
                  <TabsTrigger value="active" className="rounded-full">Active</TabsTrigger>
                  <TabsTrigger value="draft" className="rounded-full">Draft</TabsTrigger>
                  <TabsTrigger value="archived" className="rounded-full">Archived</TabsTrigger>
                </TabsList>
              </Tabs>
              <div className="flex items-center gap-3xs border border-border rounded-lg p-3xs">
                <Button
                  variant={view === "list" ? "secondary" : "ghost"}
                  size="icon-sm"
                  onClick={() => { setView("list"); setPage(1) }}
                  aria-label="List view"
                >
                  <List className="size-[16px]" />
                </Button>
                <Button
                  variant={view === "grid" ? "secondary" : "ghost"}
                  size="icon-sm"
                  onClick={() => { setView("grid"); setPage(1) }}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="size-[16px]" />
                </Button>
              </div>
            </div>
            {/* Bulk action overlay */}
            {selected.size > 0 && (
              <div className="absolute inset-0 flex items-center gap-sm px-xl bg-background rounded-t-2xl">
                <p className="sp-body-semibold text-primary flex-1">{selected.size} product{selected.size > 1 ? "s" : ""} selected</p>
                <div className="flex items-center gap-sm">
                  <Button variant="outline" size="sm" onClick={handleBulkExport}>
                    <Download className="size-[13px] mr-xs" /> Export
                  </Button>
                  <Button variant="destructive-secondary" size="sm" onClick={handleBulkArchive}>
                    <Trash2 className="size-[13px] mr-xs" /> Archive
                  </Button>
                  <Button variant="ghost" size="xs" onClick={() => setSelected(new Set())}>
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Search + Category filter */}
          <div className="flex items-stretch gap-sm px-md py-lg flex-col sm:flex-row sm:items-center">
            <SearchBox
              variant="square"
              placeholder="Search products..."
              value={search}
              onChange={(v) => { setSearch(v); setPage(1) }}
              aria-label="Search"
              className="flex-1"
            />
            <Select value={categoryFilter} onValueChange={(v) => { setCategoryFilter(v); setPage(1) }}>
              <SelectTrigger className="w-full sm:w-auto">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="fashion">Fashion</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="home">Home</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Content */}
          <div>
            {view === "list" ? (
              <>
              {/* Mobile card list — below md */}
              <div className="md:hidden p-md">
                {refreshing ? (
                  <div className="flex flex-col gap-sm">
                    {[...Array(3)].map((_, i) => (
                      <TableCard key={i}>
                        <TableCardRow className="gap-sm">
                          <div className="flex items-center gap-sm min-w-0 flex-1">
                            <CheckboxSkeleton showLabel={false} className="shrink-0" />
                            <ThumbnailSkeleton size="default" shape="square" />
                            <Skeleton textStyle="sp-body-semibold" className="w-[120px]" />
                          </div>
                          <div className="flex items-center gap-xs">
                            <BadgeSkeleton size="sm" className="w-[55px]" />
                            <ButtonSkeleton size="icon-xs" className="shrink-0" />
                          </div>
                        </TableCardRow>
                        <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                          <Skeleton textStyle="sp-caption" className="w-[50px]" />
                          <Skeleton textStyle="sp-caption" className="w-[35px]" />
                          <Skeleton textStyle="sp-caption" className="w-[40px]" />
                        </TableCardRow>
                      </TableCard>
                    ))}
                  </div>
                ) : paginated.length === 0 ? (
                  <EmptyState icon={Package} title="No products found" description="Try adjusting your filters or add a new product." />
                ) : (
                  <div className="flex flex-col gap-sm">
                    {paginated.map((product) => {
                      const sel = selected.has(product.id)
                      return (
                      <TableCard key={product.id} className={sel ? "border-primary/30 bg-primary-10" : undefined} onClick={() => setDetailSheet(product.id)}>
                        <TableCardRow className="gap-sm">
                          <div className="flex items-center gap-sm min-w-0 flex-1">
                            <Checkbox checked={sel} onCheckedChange={() => toggleOne(product.id)} aria-label={`Select ${product.name}`} className="shrink-0" onClick={(e) => e.stopPropagation()} />
                            <Thumbnail type="image" src={product.imageUrl} alt={product.name} fallback={product.image} />
                            <p className="sp-body-semibold text-foreground truncate">{product.name}</p>
                          </div>
                          <div className="flex items-center gap-xs" onClick={(e) => e.stopPropagation()}>
                            <StatusBadge status={product.status} />
                            <ProductActions product={product} />
                          </div>
                        </TableCardRow>
                        <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                          <span className={`capitalize ${categoryColors[product.category] ?? ""}`}>{product.category}</span>
                          <span className="text-foreground font-semibold">${product.price}</span>
                          <span className="flex items-center gap-3xs"><Star className="size-[10px] fill-current text-warning" />{product.rating}</span>
                        </TableCardRow>
                      </TableCard>
                      )
                    })}
                  </div>
                )}
              </div>
              {/* Desktop table — md and above */}
              <Table className="table-fixed min-w-[700px] hidden md:table">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[48px] !py-0 !pr-0 !pl-md"><Checkbox checked={allSelected} onCheckedChange={toggleAll} aria-label="Select all" /></TableHead>
                    <TableHead className="sp-label w-[28%]">Product</TableHead>
                    <TableHead className="sp-label w-[13%]">Category</TableHead>
                    <TableHead className="sp-label w-[10%]">Price</TableHead>
                    <TableHead className="sp-label w-[12%]">Status</TableHead>
                    <TableHead className="sp-label w-[10%]">Sales</TableHead>
                    <TableHead className="sp-label w-[9%]">Rating</TableHead>
                    <TableHead className="sp-label w-[8%]">Stock</TableHead>
                    <TableHead className="sp-label text-right w-[7%]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {refreshing ? (
                    [...Array(perPage)].map((_, i) => <TableRowSkeleton key={i} />)
                  ) : paginated.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} className="border-0">
                        <EmptyState icon={Package} title="No products found" description="Try adjusting your filters or add a new product." />
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginated.map((product) => (
                      <TableRow key={product.id} className="cursor-pointer" data-state={selected.has(product.id) ? "selected" : undefined} onClick={() => setDetailSheet(product.id)}>
                        <TableCell className="!py-0 !pr-0 !pl-md" onClick={(e) => e.stopPropagation()}><Checkbox checked={selected.has(product.id)} onCheckedChange={() => toggleOne(product.id)} aria-label={`Select ${product.name}`} /></TableCell>
                        <TableCell>
                          <div className="flex items-center gap-sm">
                            <Thumbnail type="image" src={product.imageUrl} alt={product.name} fallback={product.image} />
                            <div>
                              <p className="sp-body-semibold text-foreground">{product.name}</p>
                              <p className="sp-caption text-muted-foreground">{product.id}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className={`sp-caption capitalize ${categoryColors[product.category] ?? "text-muted-foreground"}`}>{product.category}</span>
                        </TableCell>
                        <TableCell className="sp-body-semibold text-foreground">${product.price}</TableCell>
                        <TableCell><StatusBadge status={product.status} /></TableCell>
                        <TableCell className="sp-caption text-muted-foreground">{product.sales.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3xs">
                            <Star className="size-[12px] fill-current text-warning" />
                            <span className="sp-caption">{product.rating}</span>
                          </div>
                        </TableCell>
                        <TableCell className="sp-caption text-muted-foreground">{product.stock}</TableCell>
                        <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                          <ProductActions product={product} />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
              </>
            ) : (
              /* Grid View */
              refreshing ? (
                <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-3 p-md">
                  {[...Array(Math.min(perPage, 6))].map((_, i) => (
                    <Skeleton key={i} className="h-[260px] rounded-2xl" />
                  ))}
                </div>
              ) : paginated.length === 0 ? (
                <EmptyState icon={Package} title="No products found" description="Try adjusting your filters or add a new product." />
              ) : (
                <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-3 p-md">
                  {paginated.map((product) => {
                    const sel = selected.has(product.id)
                    return (
                    <DCard key={product.id} className={cn("!p-0 overflow-hidden flex flex-col shadow-none relative", sel && "ring-2 ring-primary/30 bg-primary-10")}>
                      <div className="absolute top-md left-md z-10">
                        <Checkbox checked={sel} onCheckedChange={() => toggleOne(product.id)} aria-label={`Select ${product.name}`} />
                      </div>
                      <div className="flex h-[140px] items-center justify-center bg-surface-raised dark:bg-surface-inset relative p-lg">
                        <img src={product.imageUrl} alt={product.name} className="max-h-full max-w-full object-contain" onError={(e) => { e.currentTarget.style.display = "none" }} />
                        <div className="absolute top-md right-md">
                          <ProductActions product={product} />
                        </div>
                      </div>
                      <div className="p-lg flex flex-col gap-sm flex-1">
                        <div className="flex items-start gap-sm">
                          <div className="flex-1 min-w-0">
                            <Button variant="link" className="sp-body-semibold text-foreground hover:text-primary p-0 h-auto truncate block w-full justify-start" onClick={() => setDetailSheet(product.id)}>
                              {product.name}
                            </Button>
                            <p className={`sp-caption capitalize mt-3xs ${categoryColors[product.category] ?? "text-muted-foreground"}`}>{product.category}</p>
                          </div>
                          <StatusBadge status={product.status} />
                        </div>
                        <div className="flex items-center gap-sm mt-auto">
                          <span className="sp-body-semibold text-foreground flex-1">${product.price}</span>
                          <div className="flex items-center gap-3xs text-muted-foreground">
                            <Star className="size-[12px] fill-current text-warning" />
                            <span className="sp-caption">{product.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-sm text-muted-foreground">
                          <span className="sp-caption">{product.sales.toLocaleString()} sales</span>
                          <span className="sp-caption">{product.stock} in stock</span>
                        </div>
                      </div>
                    </DCard>
                    )
                  })}
                </div>
              )
            )}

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

        {/* Product Detail Sheet */}
        <Sheet open={detailSheet !== null} onOpenChange={(open) => !open && setDetailSheet(null)}>
          <SheetContent className="sm:max-w-[480px]">
            {detailProduct && (
              <WidgetSheet content="product-detail" title={detailProduct.name} description={`${detailProduct.id} · ${detailProduct.category}`} onCancel={() => setDetailSheet(null)}>
                <div className="flex flex-col gap-lg">
                {/* Image gallery */}
                <div className="flex flex-col gap-sm">
                  <div className="rounded-xl overflow-hidden bg-surface-raised dark:bg-surface-inset h-[240px] flex items-center justify-center relative p-xl">
                    <img
                      src={detailProduct.images[detailImageIdx] ?? detailProduct.imageUrl}
                      alt={detailProduct.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => { e.currentTarget.style.display = "none" }}
                    />
                    {detailProduct.images.length > 1 && (
                      <>
                        <button
                          className="absolute left-sm top-1/2 -translate-y-1/2 size-[28px] rounded-full bg-background backdrop-blur-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => setDetailImageIdx((prev) => (prev - 1 + detailProduct.images.length) % detailProduct.images.length)}
                        >
                          <ChevronLeft className="size-[14px]" />
                        </button>
                        <button
                          className="absolute right-sm top-1/2 -translate-y-1/2 size-[28px] rounded-full bg-background backdrop-blur-sm border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => setDetailImageIdx((prev) => (prev + 1) % detailProduct.images.length)}
                        >
                          <ChevronRight className="size-[14px]" />
                        </button>
                      </>
                    )}
                  </div>
                  {detailProduct.images.length > 1 && (
                    <div className="flex items-center gap-xs overflow-x-auto">
                      {detailProduct.images.map((img, idx) => (
                        <button
                          key={idx}
                          className={`size-[48px] rounded-lg overflow-hidden border-2 shrink-0 bg-surface-raised dark:bg-surface-inset transition-colors ${idx === detailImageIdx ? "border-primary" : "border-transparent hover:border-border"}`}
                          onClick={() => setDetailImageIdx(idx)}
                        >
                          <img src={img} alt={`${detailProduct.name} ${idx + 1}`} className="size-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-sm">
                  <StatusBadge status={detailProduct.status} />
                  <span className={`sp-caption capitalize ${categoryColors[detailProduct.category]}`}>{detailProduct.category}</span>
                </div>
                <p className="sp-body text-muted-foreground">{detailProduct.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  {[
                    { label: "Price", value: `$${detailProduct.price}` },
                    { label: "Stock", value: `${detailProduct.stock} units` },
                    { label: "Sales", value: detailProduct.sales.toLocaleString() },
                    { label: "Rating", value: `${detailProduct.rating} / 5.0` },
                    { label: "Revenue", value: `$${(detailProduct.price * detailProduct.sales).toLocaleString()}` },
                    { label: "Created", value: detailProduct.createdAt },
                  ].map((meta) => (
                    <div key={meta.label} className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
                      <p className="sp-caption text-muted-foreground">{meta.label}</p>
                      <p className="sp-body-semibold text-foreground mt-2xs">{meta.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-sm pt-lg border-t border-border">
                  <Button variant="outline" onClick={() => { setDetailSheet(null); const p = detailProduct; setTimeout(() => openEditSheet(p), 100) }} className="flex-1">
                    <Pencil className="size-[13px] mr-xs" /> Edit Product
                  </Button>
                </div>
              </div>
              </WidgetSheet>
            )}
          </SheetContent>
        </Sheet>

        {/* Edit Product Sheet */}
        <Sheet open={editSheet !== null} onOpenChange={(open) => { if (!saving && !open) setEditSheet(null) }}>
          <SheetContent className="sm:max-w-[480px]">
            {editProduct && (
              <WidgetSheet content="edit-product" title="Edit Product" description={editProduct.id} onCancel={() => setEditSheet(null)} onSave={handleSaveEdit} saving={saving}>
                <div className="flex flex-col gap-lg">
                <div className="flex flex-col gap-2xs">
                  <Label className="sp-label">Name</Label>
                  <Input value={editName} onChange={(e) => setEditName(e.target.value)} disabled={saving} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <div className="flex flex-col gap-2xs">
                    <Label className="sp-label">Price ($)</Label>
                    <Input type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} disabled={saving} />
                  </div>
                  <div className="flex flex-col gap-2xs">
                    <Label className="sp-label">Stock</Label>
                    <Input type="number" value={editStock} onChange={(e) => setEditStock(e.target.value)} disabled={saving} />
                  </div>
                </div>
                <div className="flex flex-col gap-2xs">
                  <Label className="sp-label">Status</Label>
                  <Select value={editStatus} onValueChange={setEditStatus} disabled={saving}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              </WidgetSheet>
            )}
          </SheetContent>
        </Sheet>

        {/* Delete Confirmation */}
        <AlertDialog open={deleteTarget !== null} onOpenChange={(open) => !open && setDeleteTarget(null)}>
          <AlertDialogContent>
            <WidgetAlertDialog content="archive-product" onAction={handleDeleteConfirm}>
              This will archive <span className="font-medium text-foreground">{deleteTarget?.name}</span>. You can restore it later.
            </WidgetAlertDialog>
          </AlertDialogContent>
        </AlertDialog>

        {/* Add Product Dialog */}
        <Dialog open={addDialog} onOpenChange={(open) => { if (!adding) setAddDialog(open) }}>
          <DialogContent>
            <WidgetDialog content="add-product" onCancel={() => setAddDialog(false)} onSave={handleAdd} saving={adding}>
              <div className="flex flex-col gap-lg pt-md">
              <div className="flex flex-col gap-2xs">
                <Label className="sp-label">Product Name</Label>
                <Input placeholder="My Product" value={addName} onChange={(e) => setAddName(e.target.value)} disabled={adding} />
              </div>
              <div className="flex flex-col gap-2xs">
                <Label className="sp-label">Category</Label>
                <Select value={addCategory} onValueChange={setAddCategory} disabled={adding}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="accessories">Accessories</SelectItem>
                    <SelectItem value="sports">Sports</SelectItem>
                    <SelectItem value="home">Home</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div className="flex flex-col gap-2xs">
                  <Label className="sp-label">Price ($)</Label>
                  <Input type="number" placeholder="49" value={addPrice} onChange={(e) => setAddPrice(e.target.value)} disabled={adding} />
                </div>
                <div className="flex flex-col gap-2xs">
                  <Label className="sp-label">Stock</Label>
                  <Input type="number" placeholder="100" value={addStock} onChange={(e) => setAddStock(e.target.value)} disabled={adding} />
                </div>
              </div>
            </div>
            </WidgetDialog>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  )
}

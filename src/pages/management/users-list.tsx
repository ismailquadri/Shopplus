import { useState, useEffect, useCallback, useMemo } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  MoreHorizontal,
  UserPlus,
  RefreshCw,
  WifiOff,
  Loader2,
  Users,
  UserCheck,
  UserX,
  Mail,
  Trash2,
  Eye,
  Shield,
  Download,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import { Button, ButtonSkeleton } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SearchBox, SearchBoxSkeleton } from "@/components/ui/search-box"
import { Label } from "@/components/ui/label"
import { Badge, BadgeSkeleton } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage, AvatarSkeleton } from "@/components/ui/avatar"
import { Checkbox, CheckboxSkeleton } from "@/components/ui/checkbox"
import { Skeleton } from "@/components/ui/skeleton"
import { Thumbnail, ThumbnailSkeleton } from "@/components/ui/thumbnail"
import { Widget, WidgetSheet, WidgetDialog, WidgetAlertDialog } from "@/components/ui/widget"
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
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

import { users, type User } from "@/data/users"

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

function UsersListSkeleton() {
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
      <div className="flex items-center gap-sm">
        <CheckboxSkeleton showLabel={false} className="shrink-0" />
        <AvatarSkeleton size="sm" className="shrink-0" />
        <div className="min-w-0 flex-1">
          <Skeleton textStyle="sp-body-semibold" className="w-3/4" />
          <Skeleton textStyle="sp-caption" />
        </div>
        <div className="flex items-center gap-xs">
          <BadgeSkeleton size="sm" className="w-[55px]" />
          <ButtonSkeleton size="icon-xs" />
        </div>
      </div>
      <TableCardRow className="sp-caption text-muted-foreground gap-sm">
        <div className="flex items-center gap-xs"><BadgeSkeleton size="sm" className="w-[45px]" /><Skeleton textStyle="sp-caption" className="w-[40px]" /></div>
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
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[35px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[35px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[45px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[35px]" /></TableHead>
                  <TableHead><Skeleton textStyle="sp-caption" className="w-[70px]" /></TableHead>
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
      <TableCell><div className="flex items-center gap-sm"><AvatarSkeleton size="sm" /><div className="flex flex-col min-w-0"><Skeleton textStyle="sp-body-semibold" className="w-[100px]" /><Skeleton textStyle="sp-caption" className="w-[140px]" /></div></div></TableCell>
      <TableCell><BadgeSkeleton size="sm" className="w-[50px]" /></TableCell>
      <TableCell><BadgeSkeleton size="sm" className="w-[55px]" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[40px]" /></TableCell>
      <TableCell><Skeleton textStyle="sp-caption" className="w-[70px]" /></TableCell>
      <TableCell className="text-right"><ButtonSkeleton size="icon-xs" /></TableCell>
    </TableRow>
  )
}

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */

const roleLabel: Record<User["role"], string> = {
  admin: "Admin",
  editor: "Editor",
  viewer: "Viewer",
  billing: "Billing",
  developer: "Developer",
}

const statusConfig: Record<User["status"], { label: string; dotClass: string; badgeVariant: "success" | "secondary" | "warning" }> = {
  active: {
    label: "Active",
    dotClass: "bg-success",
    badgeVariant: "success",
  },
  inactive: {
    label: "Inactive",
    dotClass: "bg-muted-foreground",
    badgeVariant: "secondary",
  },
  invited: {
    label: "Invited",
    dotClass: "bg-primary animate-pulse",
    badgeVariant: "warning",
  },
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function UsersListPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<"online" | "offline">("online")
  const [refreshing, setRefreshing] = useState(false)
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusTab, setStatusTab] = useState("all")
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [page, setPage] = useState(1)
  const [inviteDialog, setInviteDialog] = useState(false)
  const [inviting, setInviting] = useState(false)
  const [inviteName, setInviteName] = useState("")
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState<string>("viewer")
  const [editRoleSheet, setEditRoleSheet] = useState<string | null>(null)
  const [editRoleValue, setEditRoleValue] = useState<string>("")
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null)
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

  // Filter
  const filtered = useMemo(() => {
    return users.filter((u) => {
      if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false
      if (roleFilter !== "all" && u.role !== roleFilter) return false
      if (statusTab !== "all" && u.status !== statusTab) return false
      return true
    })
  }, [search, roleFilter, statusTab])

  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  // Bulk select
  const allSelected = paginated.length > 0 && paginated.every((u) => selected.has(u.id))
  function toggleAll() {
    const next = new Set(selected)
    if (allSelected) paginated.forEach((u) => next.delete(u.id))
    else paginated.forEach((u) => next.add(u.id))
    setSelected(next)
  }
  function toggleOne(id: string) {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id); else next.add(id)
    setSelected(next)
  }

  // KPI counts
  const totalCount = users.length
  const activeCount = users.filter((u) => u.status === "active").length
  const inactiveCount = users.filter((u) => u.status === "inactive").length
  const invitedCount = users.filter((u) => u.status === "invited").length

  // Edit role
  const editUser = editRoleSheet ? users.find((u) => u.id === editRoleSheet) : null
  const openEditRole = useCallback((user: User) => {
    setEditRoleSheet(user.id)
    setEditRoleValue(user.role)
  }, [])

  // Handlers
  const handleRefresh = useCallback(() => {
    setRefreshing(true)
    setTimeout(() => { setRefreshing(false); toast.success("Users refreshed") }, 800)
  }, [])

  const handleInvite = useCallback(() => {
    setInviting(true)
    setTimeout(() => {
      setInviting(false)
      setInviteDialog(false)
      toast.success(`Invite sent to ${inviteEmail}`)
      setInviteName(""); setInviteEmail(""); setInviteRole("viewer")
    }, 1500)
  }, [inviteEmail])

  const handleSaveRole = useCallback(() => {
    toast.success(`Role updated to ${roleLabel[editRoleValue as User["role"]]}`)
    setEditRoleSheet(null)
  }, [editRoleValue])

  const handleDeleteConfirm = useCallback(() => {
    if (!deleteTarget) return
    toast.success(`${deleteTarget.name} removed`)
    setDeleteTarget(null)
  }, [deleteTarget])

  const handleBulkExport = useCallback(() => {
    toast(`Exporting ${selected.size} users...`)
    setTimeout(() => { toast.success("Export complete"); setSelected(new Set()) }, 800)
  }, [selected.size])

  const handleBulkDelete = useCallback(() => {
    toast.success(`${selected.size} users removed`)
    setSelected(new Set())
  }, [selected.size])

  if (loading) return <UsersListSkeleton />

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
            <h1 className="sp-h3 text-foreground">Users</h1>
          </div>
          <Button onClick={() => setInviteDialog(true)} className="shrink-0">
            <UserPlus className="mr-xs size-[14px]" />
            <span className="hidden sm:inline">Invite User</span>
            <span className="sm:hidden">Invite</span>
          </Button>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg stagger-children">
          <Card className="h-full"><Widget content="kpi-users-total" parent="card" position="Users" overrideValue={String(totalCount)} /></Card>
          <Card className="h-full"><Widget content="kpi-users-active" parent="card" position="Users" overrideValue={String(activeCount)} /></Card>
          <Card className="h-full"><Widget content="kpi-users-inactive" parent="card" position="Users" overrideValue={String(inactiveCount)} /></Card>
          <Card className="h-full"><Widget content="kpi-users-invited" parent="card" position="Users" overrideValue={String(invitedCount)} /></Card>
        </div>

        {/* Users table card */}
        <Card size="none" className="h-full"><Widget content="users-table" parent="card" position="Users">
          {/* Card header: always rendered for stable height */}
          <div className="relative p-md pb-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-md">
              <div className="flex-1 flex items-center gap-md">
                <div>
                  <h3 className="sp-h4 text-foreground">All Users</h3>
                  <p className="sp-caption text-muted-foreground mt-3xs">{filtered.length} users found</p>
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
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="invited">Invited</SelectItem>
                </SelectContent>
              </Select>
              {/* Desktop: Pill tabs */}
              <Tabs value={statusTab} onValueChange={(v) => { setStatusTab(v); setPage(1) }}>
                <TabsList className="rounded-full hidden sm:inline-flex">
                  <TabsTrigger value="all" className="rounded-full">All</TabsTrigger>
                  <TabsTrigger value="active" className="rounded-full">Active</TabsTrigger>
                  <TabsTrigger value="inactive" className="rounded-full">Inactive</TabsTrigger>
                  <TabsTrigger value="invited" className="rounded-full">Invited</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            {/* Bulk action overlay */}
            {selected.size > 0 && (
              <div className="absolute inset-0 flex items-center gap-sm px-xl bg-background rounded-t-2xl">
                <p className="sp-body-semibold text-primary flex-1">{selected.size} user{selected.size > 1 ? "s" : ""} selected</p>
                <div className="flex items-center gap-sm">
                  <Button variant="outline" size="sm" onClick={handleBulkExport}>
                    <Download className="size-[13px] mr-xs" /> Export
                  </Button>
                  <Button variant="destructive-secondary" size="sm" onClick={handleBulkDelete}>
                    <Trash2 className="size-[13px] mr-xs" /> Remove
                  </Button>
                  <Button variant="ghost" size="xs" onClick={() => setSelected(new Set())}>
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Search + Role filter */}
          <div className="flex items-stretch gap-sm px-md py-lg flex-col sm:flex-row sm:items-center">
            <SearchBox
              variant="square"
              placeholder="Search by name or email..."
              value={search}
              onChange={(v) => { setSearch(v); setPage(1) }}
              aria-label="Search"
              className="flex-1"
            />
            <Select value={roleFilter} onValueChange={(v) => { setRoleFilter(v); setPage(1) }}>
              <SelectTrigger className="w-full sm:w-auto">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="editor">Editor</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
                <SelectItem value="billing">Billing</SelectItem>
                <SelectItem value="developer">Developer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mobile card list — below md */}
          <div className="md:hidden p-md">
            {refreshing ? (
              <div className="flex flex-col gap-sm">
                {[...Array(3)].map((_, i) => (
                  <TableCard key={i}>
                    <div className="flex items-center gap-sm">
                      <CheckboxSkeleton showLabel={false} className="shrink-0" />
                      <AvatarSkeleton size="sm" className="shrink-0" />
                      <div className="min-w-0 flex-1">
                        <Skeleton textStyle="sp-body-semibold" className="w-3/4" />
                        <Skeleton textStyle="sp-caption" />
                      </div>
                      <div className="flex items-center gap-xs">
                        <BadgeSkeleton size="sm" className="w-[55px]" />
                        <ButtonSkeleton size="icon-xs" />
                      </div>
                    </div>
                    <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                      <div className="flex items-center gap-xs"><BadgeSkeleton size="sm" className="w-[45px]" /><Skeleton textStyle="sp-caption" className="w-[40px]" /></div>
                      <Skeleton textStyle="sp-caption" className="w-[70px]" />
                    </TableCardRow>
                  </TableCard>
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <EmptyState icon={Users} title="No users found" description="Try adjusting your filters or invite a new user." />
            ) : (
              <div className="flex flex-col gap-sm">
                {paginated.map((user) => {
                  const status = statusConfig[user.status]
                  const sel = selected.has(user.id)
                  return (
                    <Link key={user.id} to={`/management/users/${user.id}`} className="block" onClick={(e) => selected.size > 0 && e.preventDefault()}>
                      <TableCard className={sel ? "border-primary/30 bg-primary-10" : undefined}>
                        <div className="flex items-center gap-sm">
                          <Checkbox checked={sel} onCheckedChange={() => toggleOne(user.id)} aria-label={`Select ${user.name}`} className="shrink-0" onClick={(e) => e.stopPropagation()} />
                          <Avatar avatarSize="sm" className="ring-1 ring-ring">
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback className="sp-caption">{user.avatar}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="sp-body-semibold text-foreground truncate">{user.name}</p>
                            <p className="sp-caption text-muted-foreground truncate">{user.email}</p>
                          </div>
                          <div className="flex items-center gap-xs" onClick={(e) => e.stopPropagation()}>
                            <Badge variant={status.badgeVariant} level="secondary" size="sm" className="shrink-0">{status.label}</Badge>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground shrink-0" aria-label="More options">
                                  <MoreHorizontal className="size-[14px]" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem asChild>
                                  <Link to={`/management/users/${user.id}`}>
                                    <Eye className="size-[14px]" /> View Profile
                                  </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => openEditRole(user)}>
                                  <Shield className="size-[14px]" /> Edit Role
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => { toast(`Exporting ${user.name}...`); setTimeout(() => toast.success("Export complete"), 800) }}>
                                  <Download className="size-[14px]" /> Export Data
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => setDeleteTarget(user)}>
                                  <Trash2 className="size-[14px]" /> Remove User
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                        <TableCardRow className="sp-caption text-muted-foreground gap-sm">
                          <span><Badge variant="outline" size="sm" className="mr-xs">{roleLabel[user.role]}</Badge> · {user.plan}</span>
                          <span>{user.lastActive}</span>
                        </TableCardRow>
                      </TableCard>
                    </Link>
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
                  <TableHead className="w-[48px] !py-0 !pr-0 !pl-md">
                    <Checkbox checked={allSelected} onCheckedChange={toggleAll} aria-label="Select all" />
                  </TableHead>
                  <TableHead className="sp-label w-[28%]">User</TableHead>
                  <TableHead className="sp-label w-[13%]">Role</TableHead>
                  <TableHead className="sp-label w-[14%]">Status</TableHead>
                  <TableHead className="sp-label w-[13%]">Plan</TableHead>
                  <TableHead className="sp-label w-[18%]">Last Active</TableHead>
                  <TableHead className="sp-label text-right w-[10%]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {refreshing ? (
                  [...Array(perPage)].map((_, i) => <TableRowSkeleton key={i} />)
                ) : paginated.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="border-0">
                      <EmptyState icon={Users} title="No users found" description="Try adjusting your filters or invite a new user." />
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((user) => {
                    const status = statusConfig[user.status]
                    return (
                      <TableRow key={user.id} className="group cursor-pointer" onClick={() => navigate(`/management/users/${user.id}`)}>
                        <TableCell className="!py-0 !pr-0 !pl-md" onClick={(e) => e.stopPropagation()}>
                          <Checkbox checked={selected.has(user.id)} onCheckedChange={() => toggleOne(user.id)} aria-label={`Select ${user.name}`} />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-sm">
                            <Avatar className="size-[32px] ring-1 ring-ring">
                              <AvatarImage src={user.avatarUrl} alt={user.name} />
                              <AvatarFallback className="sp-caption">{user.avatar}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <p className="sp-body-semibold text-foreground truncate">{user.name}</p>
                              <p className="sp-caption text-muted-foreground truncate">{user.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" size="sm">{roleLabel[user.role]}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={status.badgeVariant} level="secondary" size="sm">{status.label}</Badge>
                        </TableCell>
                        <TableCell className="sp-caption text-muted-foreground capitalize">{user.plan}</TableCell>
                        <TableCell className="sp-caption text-muted-foreground">{user.lastActive}</TableCell>
                        <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground" aria-label="More options">
                                <MoreHorizontal className="size-[14px]" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem asChild>
                                <Link to={`/management/users/${user.id}`}>
                                  <Eye className="size-[14px]" /> View Profile
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => openEditRole(user)}>
                                <Shield className="size-[14px]" /> Edit Role
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => { toast(`Exporting ${user.name}...`); setTimeout(() => toast.success("Export complete"), 800) }}>
                                <Download className="size-[14px]" /> Export Data
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => setDeleteTarget(user)}>
                                <Trash2 className="size-[14px]" /> Remove User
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
                      <PaginationPrevious onClick={() => setPage(Math.max(1, page - 1))} className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"} />
                    </PaginationItem>
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      let pageNum: number
                      if (totalPages <= 5) pageNum = i + 1
                      else if (page <= 3) pageNum = i + 1
                      else if (page >= totalPages - 2) pageNum = totalPages - 4 + i
                      else pageNum = page - 2 + i
                      return (
                        <PaginationItem key={pageNum}>
                          <PaginationLink isActive={page === pageNum} onClick={() => setPage(pageNum)} className="cursor-pointer">{pageNum}</PaginationLink>
                        </PaginationItem>
                      )
                    })}
                    <PaginationItem>
                      <PaginationNext onClick={() => setPage(Math.min(totalPages, page + 1))} className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"} />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
          </div>
        </Widget>
        </Card>

        {/* Edit Role Sheet */}
        <Sheet open={editRoleSheet !== null} onOpenChange={(open) => !open && setEditRoleSheet(null)}>
          <SheetContent className="sm:max-w-[400px]">
            {editUser && (
              <WidgetSheet content="edit-user-role" title="Edit Role" description={`Change role for ${editUser.name}`} onCancel={() => setEditRoleSheet(null)} onSave={handleSaveRole}>
                <div className="flex flex-col gap-lg">
                <div className="flex items-center gap-sm p-lg rounded-xl bg-surface-raised dark:bg-surface-inset">
                  <Avatar className="size-[40px] ring-1 ring-ring">
                    <AvatarImage src={editUser.avatarUrl} alt={editUser.name} />
                    <AvatarFallback className="sp-body-semibold">{editUser.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="sp-body-semibold text-foreground">{editUser.name}</p>
                    <p className="sp-caption text-muted-foreground">{editUser.email}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-2xs">
                  <Label className="sp-label">Role</Label>
                  <Select value={editRoleValue} onValueChange={setEditRoleValue}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="editor">Editor</SelectItem>
                      <SelectItem value="viewer">Viewer</SelectItem>
                      <SelectItem value="billing">Billing</SelectItem>
                      <SelectItem value="developer">Developer</SelectItem>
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
            <WidgetAlertDialog content="delete-user" onAction={handleDeleteConfirm}>
              This will permanently remove <span className="font-medium text-foreground">{deleteTarget?.name}</span> and all their data.
            </WidgetAlertDialog>
          </AlertDialogContent>
        </AlertDialog>

        {/* Invite User Dialog */}
        <Dialog open={inviteDialog} onOpenChange={(open) => { if (!inviting) setInviteDialog(open) }}>
          <DialogContent>
            <WidgetDialog content="invite-user" onCancel={() => setInviteDialog(false)} onSave={handleInvite} saving={inviting}>
              <div className="flex flex-col gap-lg">
              <div className="flex flex-col gap-2xs">
                <Label className="sp-label">Full Name</Label>
                <Input placeholder="John Doe" value={inviteName} onChange={(e) => setInviteName(e.target.value)} disabled={inviting} />
              </div>
              <div className="flex flex-col gap-2xs">
                <Label className="sp-label">Email</Label>
                <Input placeholder="john@company.com" type="email" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} disabled={inviting} />
              </div>
              <div className="flex flex-col gap-2xs">
                <Label className="sp-label">Role</Label>
                <Select value={inviteRole} onValueChange={setInviteRole} disabled={inviting}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                    <SelectItem value="developer">Developer</SelectItem>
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

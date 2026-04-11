import { useState, useEffect, useCallback } from "react"
import {
  Check,
  CreditCard,
  Download,
  RefreshCw,
  WifiOff,
  Zap,
  BarChart3,
  Users,
  HardDrive,
  Loader2,
  Plus,
  Trash2,
  AlertTriangle,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import { Button, ButtonSkeleton } from "@/components/ui/button"
import { Badge, BadgeSkeleton } from "@/components/ui/badge"
import { Progress, ProgressSkeleton } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Thumbnail, ThumbnailSkeleton } from "@/components/ui/thumbnail"
import { BreadcrumbSkeleton } from "@/components/ui/breadcrumb"
import { Widget, WidgetAlertDialog } from "@/components/ui/widget"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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
import { TooltipProvider } from "@/components/ui/tooltip"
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

function BillingSkeleton() {
  /* KPI Billing style */
  const KpiSk = () => (
    <div className="flex flex-col gap-sm">
      <div className="flex items-center gap-md">
        <ThumbnailSkeleton size="default" shape="square" />
        <div className="flex-1 min-w-0">
          <Skeleton textStyle="sp-kpi-md" className="w-16" />
          <Skeleton textStyle="sp-caption" className="w-24" />
        </div>
      </div>
      <ProgressSkeleton />
      <Skeleton textStyle="sp-caption" className="w-20" />
    </div>
  )
  return (
    <div className="flex flex-col gap-lg">
      <BreadcrumbSkeleton items={2} />
      <Skeleton textStyle="sp-h3" className="w-[100px]" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg">
        {[1, 2, 3, 4].map(i => <Card key={i} className="shadow-none"><KpiSk /></Card>)}
      </div>
      {/* Current Plan */}
      <Card className="shadow-none">
        <div className="flex items-center gap-md mb-md">
          <div className="flex-1">
            <Skeleton textStyle="sp-h4" className="w-[100px]" />
            <Skeleton textStyle="sp-caption" className="w-[200px] mt-3xs" />
          </div>
          <BadgeSkeleton size="sm" className="w-[50px]" />
        </div>
        <div className="flex flex-col gap-sm">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center gap-xs">
              <Skeleton className="size-[16px] rounded-sm" />
              <Skeleton textStyle="sp-body" className="w-[180px]" />
            </div>
          ))}
        </div>
        <div className="flex gap-sm mt-md">
          <ButtonSkeleton size="sm" className="w-[100px]" />
          <ButtonSkeleton size="sm" className="w-[120px]" />
        </div>
      </Card>
      {/* Payment Methods */}
      <Card className="shadow-none">
        <Skeleton textStyle="sp-h4" className="w-[130px] mb-md" />
        <div className="flex flex-col gap-sm">
          {[1, 2].map(i => (
            <div key={i} className="flex items-center gap-sm p-sm rounded-lg border border-border">
              <Skeleton className="size-[32px] rounded-lg" />
              <div className="flex-1">
                <Skeleton textStyle="sp-body-medium" className="w-[120px]" />
                <Skeleton textStyle="sp-caption" className="w-[80px] mt-3xs" />
              </div>
              <ButtonSkeleton size="icon-xs" />
            </div>
          ))}
        </div>
      </Card>
      {/* Billing History — EXACT clone of default */}
      <Card size="none" className="shadow-none">
        {/* Header — copy of default p-md sm:p-xl pb-0 */}
        <div className="p-md sm:p-xl pb-0">
          <div className="flex items-center gap-sm">
            <div className="flex-1">
              <Skeleton textStyle="sp-h4" className="w-[110px]" />
              <Skeleton textStyle="sp-caption" className="w-[160px] mt-3xs" />
            </div>
            <ButtonSkeleton size="sm" className="w-[120px]" />
          </div>
        </div>
        {/* Mobile card list — below md */}
        <div className="md:hidden p-md">
          <div className="flex flex-col gap-sm">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="rounded-xl border border-border dark:border-white/[0.06] p-md flex flex-col gap-sm">
                <div className="flex items-center gap-sm">
                  <Skeleton textStyle="sp-body-semibold" className="w-[100px] flex-1" />
                  <BadgeSkeleton size="sm" className="w-[45px]" />
                </div>
                <div className="flex items-center gap-sm">
                  <Skeleton textStyle="sp-caption" className="w-[80px] flex-1" />
                  <Skeleton textStyle="sp-body-semibold" className="w-[50px]" />
                </div>
                <div className="flex items-center justify-end gap-xs">
                  <ButtonSkeleton size="icon-xs" />
                </div>
              </div>
            ))}
          </div>
          <Skeleton textStyle="sp-caption" className="w-full pt-lg border-t border-border-subtle mt-md" />
        </div>
        {/* Table — md and above */}
        <div className="hidden md:block">
          <Table className="table-fixed min-w-[600px]">
            <TableHeader>
              <TableRow>
                <TableHead className="sp-label w-[22%]"><Skeleton textStyle="sp-caption" className="w-[50px]" /></TableHead>
                <TableHead className="sp-label w-[22%]"><Skeleton textStyle="sp-caption" className="w-[30px]" /></TableHead>
                <TableHead className="sp-label text-right w-[18%]"><Skeleton textStyle="sp-caption" className="w-[50px] ml-auto" /></TableHead>
                <TableHead className="sp-label w-[20%]"><Skeleton textStyle="sp-caption" className="w-[40px]" /></TableHead>
                <TableHead className="sp-label text-right w-[18%]"><Skeleton textStyle="sp-caption" className="w-[24px] ml-auto" /></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[1, 2, 3, 4, 5].map(i => (
                <TableRow key={i}>
                  <TableCell className="sp-body-semibold"><Skeleton textStyle="sp-body-semibold" className="w-[100px]" /></TableCell>
                  <TableCell className="sp-caption"><Skeleton textStyle="sp-caption" className="w-[80px]" /></TableCell>
                  <TableCell className="text-right"><Skeleton textStyle="sp-body-semibold" className="w-[50px] ml-auto" /></TableCell>
                  <TableCell><BadgeSkeleton size="sm" className="w-[45px]" /></TableCell>
                  <TableCell className="text-right"><ButtonSkeleton size="icon-xs" className="ml-auto" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="p-md border-t border-border">
          <Skeleton textStyle="sp-caption" className="w-full" />
        </div>
      </Card>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const plans = [
  {
    name: "Free",
    price: 0,
    features: ["5 projects", "1 GB storage", "Basic analytics", "Email support"],
    current: false,
  },
  {
    name: "Pro",
    price: 29,
    features: ["Unlimited projects", "50 GB storage", "Advanced analytics", "Priority support", "API access", "Custom reports"],
    current: false,
  },
  {
    name: "Enterprise",
    price: 99,
    features: ["Everything in Pro", "Unlimited storage", "SSO & SAML", "Dedicated account manager", "SLA guarantee", "Custom integrations", "Audit logs"],
    current: true,
  },
]

const usage = [
  { label: "Storage", used: 32.4, total: 100, unit: "GB", icon: HardDrive, color: "primary" as const },
  { label: "API Calls", used: 847000, total: 1000000, unit: "calls", icon: BarChart3, color: "success" as const },
  { label: "Team Members", used: 12, total: 50, unit: "seats", icon: Users, color: "primary" as const },
  { label: "Projects", used: 8, total: -1, unit: "projects", icon: Zap, color: "warning" as const },
]

const billingHistory = [
  { id: "INV-2026-002", date: "Feb 1, 2026", amount: 99.00, status: "paid" },
  { id: "INV-2026-001", date: "Jan 1, 2026", amount: 99.00, status: "paid" },
  { id: "INV-2025-012", date: "Dec 1, 2025", amount: 99.00, status: "pending" },
  { id: "INV-2025-011", date: "Nov 1, 2025", amount: 99.00, status: "paid" },
  { id: "INV-2025-010", date: "Oct 1, 2025", amount: 29.00, status: "failed" },
  { id: "INV-2025-009", date: "Sep 1, 2025", amount: 29.00, status: "paid" },
]

function formatUsage(used: number, unit: string): string {
  if (unit === "calls") return `${(used / 1000).toFixed(0)}K`
  if (unit === "GB") return `${used} GB`
  return `${used}`
}

function formatTotal(total: number, unit: string): string {
  if (total === -1) return "Unlimited"
  if (unit === "calls") return `${(total / 1000000).toFixed(0)}M`
  if (unit === "GB") return `${total} GB`
  return `${total}`
}

const statusBadgeConfig: Record<string, { dotClass: string; badgeVariant: "success" | "warning" | "destructive"; label: string }> = {
  paid: { dotClass: "bg-success", badgeVariant: "success", label: "Paid" },
  pending: { dotClass: "bg-warning", badgeVariant: "warning", label: "Pending" },
  failed: { dotClass: "bg-destructive", badgeVariant: "destructive", label: "Failed" },
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function BillingPage() {
  const [loading, setLoading] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<"online" | "offline">("online")
  const [refreshing, setRefreshing] = useState(false)
  const [cancelDialog, setCancelDialog] = useState(false)
  const [cancelling, setCancelling] = useState(false)
  const [removeCardDialog, setRemoveCardDialog] = useState(false)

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

  const handleRefresh = useCallback(() => {
    setRefreshing(true)
    setTimeout(() => { setRefreshing(false); toast.success("Billing refreshed") }, 800)
  }, [])

  const handleCancelSubscription = useCallback(() => {
    setCancelling(true)
    setTimeout(() => {
      setCancelling(false)
      setCancelDialog(false)
      toast.success("Subscription cancellation scheduled")
    }, 800)
  }, [])

  const handleRemoveCard = useCallback(() => {
    setRemoveCardDialog(false)
    toast.success("Payment method removed")
  }, [])

  const handleDownloadAll = useCallback(() => {
    toast("Downloading all invoices...")
    setTimeout(() => toast.success("All invoices downloaded"), 1200)
  }, [])

  const handleRetryPayment = useCallback((id: string) => {
    toast(`Retrying payment for ${id}...`)
    setTimeout(() => toast.success("Payment retried successfully"), 1000)
  }, [])

  if (loading) return <BillingSkeleton />

  const currentPlan = plans.find((p) => p.current)

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex flex-col gap-lg">
        {/* Offline banner */}
        {connectionStatus === "offline" && (
          <div className="flex items-center gap-sm px-lg py-sm rounded-xl bg-warning-subtle border border-warning-border text-warning-subtle-foreground">
            <WifiOff className="size-[16px] shrink-0" />
            <p className="sp-body-medium flex-1">You're offline. Billing data may not be current.</p>
            <Button variant="ghost" size="xs" className="text-warning-subtle-foreground hover:text-warning" onClick={() => window.location.reload()}>
              <RefreshCw className="size-[13px]" /> Reconnect
            </Button>
          </div>
        )}

        {/* Page header */}
        <div className="flex items-center gap-sm">
          <div className="flex-1">
            <p className="sp-caption text-muted-foreground">Settings</p>
            <h1 className="sp-h3 text-foreground">Billing</h1>
          </div>
          <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground shrink-0" onClick={handleRefresh} aria-label="Refresh">
            <RefreshCw className={`size-[13px] ${refreshing ? "animate-spin" : ""}`} />
          </Button>
        </div>

        {/* Usage KPI cards */}
        {refreshing ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-[90px] rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-lg stagger-children">
            <Card className="h-full"><Widget content="kpi-storage" parent="card" position="Billing" /></Card>
            <Card className="h-full"><Widget content="kpi-api-calls" parent="card" position="Billing" /></Card>
            <Card className="h-full"><Widget content="kpi-team-members" parent="card" position="Billing" /></Card>
            <Card className="h-full"><Widget content="kpi-projects" parent="card" position="Billing" /></Card>
          </div>
        )}

        {refreshing ? (
          <>
            <Skeleton className="h-[280px] rounded-2xl" />
            <Skeleton className="h-[120px] rounded-2xl" />
            <Skeleton className="h-[300px] rounded-2xl" />
          </>
        ) : (
          <>
            {/* Current Plan */}
            <DCard>
              <Widget content="current-plan" parent="card" position="Billing">
              <div className="flex flex-col sm:flex-row sm:items-center gap-sm mb-lg">
                <div className="min-w-0 flex-1">
                  <h3 className="sp-h4 text-foreground">Current Plan</h3>
                  <p className="sp-caption text-muted-foreground mt-3xs truncate">You are on the {currentPlan?.name} plan · Next billing on Mar 1, 2026</p>
                </div>
                <div className="flex items-center gap-sm shrink-0">
                  <span className="inline-flex items-center gap-xs px-sm py-3xs rounded-full bg-primary-10 dark:bg-primary-20 text-primary sp-caption font-medium">
                    <Zap className="size-[10px]" /> {currentPlan?.name}
                  </span>
                  <Button
                    variant="ghost"
                    size="xs"
                    className="text-destructive hover:text-destructive hover:bg-destructive-subtle"
                    onClick={() => setCancelDialog(true)}
                  >
                    Cancel Plan
                  </Button>
                </div>
              </div>
              <div className="grid gap-lg sm:grid-cols-2 md:grid-cols-3">
                {plans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`rounded-xl border p-lg flex flex-col gap-md transition-colors ${
                      plan.current
                        ? "border-primary bg-primary-10 dark:bg-primary-20"
                        : "border-border dark:border-border-subtle"
                    }`}
                  >
                    <div>
                      <h3 className="sp-h4 text-foreground">{plan.name}</h3>
                      <div className="flex items-baseline gap-3xs mt-xs">
                        <span className="sp-kpi-lg text-foreground">${plan.price}</span>
                        <span className="sp-caption text-muted-foreground">/month</span>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-xs flex-1">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-xs">
                          <Check className="size-[14px] text-primary shrink-0" />
                          <span className="sp-caption text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={plan.current ? "outline" : "default"}
                      className="w-full"
                      disabled={plan.current}
                      onClick={() => !plan.current && toast.success(`Switching to ${plan.name} plan...`)}
                    >
                      {plan.current ? "Current Plan" : plan.price === 0 ? "Downgrade" : "Upgrade"}
                    </Button>
                  </div>
                ))}
              </div>
              </Widget>
            </DCard>

            {/* Payment Methods */}
            <DCard>
              <Widget content="payment-methods" parent="card" position="Billing">
              <div className="flex items-center gap-sm mb-lg">
                <div className="flex-1">
                  <h3 className="sp-h4 text-foreground">Payment Methods</h3>
                  <p className="sp-caption text-muted-foreground mt-3xs">Manage your payment details</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => toast.success("Opening add payment method...")}>
                  <Plus className="size-[14px] mr-xs" /> Add Method
                </Button>
              </div>
              <div className="flex flex-col gap-md">
                {/* Card 1 - Default */}
                <div className="flex items-center gap-md rounded-xl border border-border dark:border-border-subtle p-lg">
                  <Thumbnail type="icon" color="primary" icon={<CreditCard className="size-[18px]" />} />
                  <div className="flex-1">
                    <p className="sp-body-semibold text-foreground">Visa ending in 4242</p>
                    <p className="sp-caption text-muted-foreground">Expires 12/2027</p>
                  </div>
                  <Badge variant="outline" size="sm">Default</Badge>
                  <Button variant="outline" size="sm" onClick={() => toast.success("Opening payment settings...")}>
                    Update
                  </Button>
                </div>
                {/* Card 2 - Backup */}
                <div className="flex items-center gap-md rounded-xl border border-border dark:border-border-subtle p-lg">
                  <Thumbnail type="icon" icon={<CreditCard className="size-[18px] text-muted-foreground" />} />
                  <div className="flex-1">
                    <p className="sp-body-semibold text-foreground">Mastercard ending in 8371</p>
                    <p className="sp-caption text-muted-foreground">Expires 06/2026</p>
                  </div>
                  <Button variant="ghost" size="xs" className="text-muted-foreground hover:text-foreground" onClick={() => toast.success("Set as default payment method")}>
                    Set Default
                  </Button>
                  <Button
                    variant="ghost"
                    size="xs"
                    className="text-destructive hover:text-destructive hover:bg-destructive-subtle"
                    onClick={() => setRemoveCardDialog(true)}
                    aria-label="Remove card"
                  >
                    <Trash2 className="size-[13px]" />
                  </Button>
                </div>
              </div>
              </Widget>
            </DCard>

            {/* Billing History */}
            <Card size="none" className="h-full">
              <Widget content="billing-history" parent="card" position="Billing">
              <div className="p-md sm:p-xl pb-0">
                <div className="flex items-center gap-sm">
                  <div className="flex-1">
                    <h3 className="sp-h4 text-foreground">Billing History</h3>
                    <p className="sp-caption text-muted-foreground mt-3xs">Download past invoices</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleDownloadAll}>
                    <Download className="size-[14px] mr-xs" /> Download All
                  </Button>
                </div>
              </div>
              {/* Mobile card list — below md */}
              <div className="md:hidden p-md">
                <div className="flex flex-col gap-sm">
                  {billingHistory.map((invoice) => {
                    const cfg = statusBadgeConfig[invoice.status] ?? statusBadgeConfig.paid
                    return (
                      <div key={invoice.id} className="rounded-xl border border-border dark:border-white/[0.06] p-md flex flex-col gap-sm">
                        <div className="flex items-center gap-sm">
                          <span className="sp-body-semibold text-foreground flex-1">{invoice.id}</span>
                          <Badge variant={cfg.badgeVariant} level="secondary" size="sm">{cfg.label}</Badge>
                        </div>
                        <div className="flex items-center gap-sm">
                          <span className="sp-caption text-muted-foreground flex-1">{invoice.date}</span>
                          <span className="sp-body-semibold text-foreground">${invoice.amount.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center justify-end gap-xs">
                          {invoice.status === "failed" && (
                            <Button variant="ghost" size="xs" className="text-destructive hover:text-destructive hover:bg-destructive-subtle sp-caption" onClick={() => handleRetryPayment(invoice.id)}>
                              Retry
                            </Button>
                          )}
                          <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground" onClick={() => { toast(`Downloading ${invoice.id}...`); setTimeout(() => toast.success("Downloaded"), 800) }} aria-label="Download">
                            <Download className="size-[14px]" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <p className="sp-caption text-muted-foreground text-center pt-lg border-t border-border-subtle mt-md">
                  Need help with billing? Contact support at billing@shoppulse.io
                </p>
              </div>

              {/* Table — md and above */}
              <div className="hidden md:block">
                <Table className="table-fixed min-w-[600px]">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="sp-label w-[22%]">Invoice</TableHead>
                      <TableHead className="sp-label w-[22%]">Date</TableHead>
                      <TableHead className="sp-label text-right w-[18%]">Amount</TableHead>
                      <TableHead className="sp-label w-[20%]">Status</TableHead>
                      <TableHead className="sp-label text-right w-[18%]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {billingHistory.map((invoice) => {
                      const cfg = statusBadgeConfig[invoice.status] ?? statusBadgeConfig.paid
                      return (
                        <TableRow key={invoice.id} className="group">
                          <TableCell className="sp-body-semibold text-foreground">{invoice.id}</TableCell>
                          <TableCell className="sp-caption text-muted-foreground">{invoice.date}</TableCell>
                          <TableCell className="text-right sp-body-semibold text-foreground">${invoice.amount.toFixed(2)}</TableCell>
                          <TableCell>
                            <Badge variant={cfg.badgeVariant} level="secondary" size="sm">{cfg.label}</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-xs">
                              {invoice.status === "failed" && (
                                <Button
                                  variant="ghost"
                                  size="xs"
                                  className="text-destructive hover:text-destructive hover:bg-destructive-subtle sp-caption"
                                  onClick={() => handleRetryPayment(invoice.id)}
                                >
                                  Retry
                                </Button>
                              )}
                              <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground" onClick={() => { toast(`Downloading ${invoice.id}...`); setTimeout(() => toast.success("Downloaded"), 800) }} aria-label="Download">
                                <Download className="size-[14px]" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
                <p className="sp-caption text-muted-foreground text-center pt-lg border-t border-border-subtle mt-md">
                  Need help with billing? Contact support at billing@shoppulse.io
                </p>
              </div>
              </Widget>
            </Card>
          </>
        )}

        {/* Cancel Subscription AlertDialog */}
        <AlertDialog open={cancelDialog} onOpenChange={setCancelDialog}>
          <AlertDialogContent>
            <WidgetAlertDialog content="cancel-subscription" onAction={handleCancelSubscription} saving={cancelling}>
              Your {currentPlan?.name} plan will remain active until Mar 1, 2026. After that, you'll be downgraded to the Free plan with limited features.
            </WidgetAlertDialog>
          </AlertDialogContent>
        </AlertDialog>

        {/* Remove Card AlertDialog */}
        <AlertDialog open={removeCardDialog} onOpenChange={setRemoveCardDialog}>
          <AlertDialogContent>
            <WidgetAlertDialog content="remove-payment" onAction={handleRemoveCard}>
              Mastercard ending in 8371 will be removed from your account. Make sure you have another payment method configured.
            </WidgetAlertDialog>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </TooltipProvider>
  )
}

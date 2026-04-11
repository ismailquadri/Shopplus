import * as React from "react"
import {
  DollarSign, PiggyBank, BadgeDollarSign, Receipt, ArrowUpRight, ArrowDownRight, ArrowRight,
  MoreHorizontal, Eye, Download, TrendingUp, ShoppingCart, Store, Smartphone, Package,
  Copy, FileText, BarChart3, RefreshCw, Pencil, XCircle, Trash2, Users,
  ChevronLeft, ChevronRight, Plus, Mail, Shield, CreditCard, Check, Zap, AlertTriangle, Globe, Warehouse,
  Clock, PackageCheck, CheckCircle2, CalendarClock, UserCheck, UserX, HardDrive, Target, Ellipsis,
  Camera, EyeOff, Key, Save, Loader2, LogOut, Laptop, Moon, Sun, Monitor as MonitorIcon,
  Filter, Calendar, Printer, ExternalLink, Share2,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { figma } from "@/lib/figma-dev"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Thumbnail } from "@/components/ui/thumbnail"
import { Progress, type ProgressType } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { SearchBox } from "@/components/ui/search-box"
import { ListItem } from "@/components/ui/list-item"
import {
  Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious,
} from "@/components/ui/pagination"
import { ShopPulseLogo } from "@/components/layout/auth-layout"
import {
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis,
  BarChart, Bar, LabelList, BarChart as BarChartType,
} from "recharts"
import { Sparkles } from "lucide-react"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip as TT, TooltipContent, TooltipTrigger,
} from "@/components/ui/tooltip"

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SLOT — Unified content composition component
   Properties: Parent (Card/Sheet/Dialog) × Content (KPI/Order Detail/...)
   Atomic: composes DS primitives inside parent slots.
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

type WidgetParent = "card" | "sheet" | "dialog"
type WidgetContent =
  // KPI — Dashboard
  | "kpi-balance" | "kpi-savings" | "kpi-income" | "kpi-expenses"
  // KPI — Analytics
  | "kpi-total-revenue" | "kpi-total-orders" | "kpi-net-profit" | "kpi-avg-order"
  // KPI — Reports
  | "kpi-total-reports" | "kpi-completed" | "kpi-processing" | "kpi-scheduled"
  // KPI — Orders
  | "kpi-orders-total" | "kpi-orders-revenue" | "kpi-orders-pending" | "kpi-orders-delivered"
  // KPI — Products
  | "kpi-products-total" | "kpi-products-active" | "kpi-products-revenue" | "kpi-products-rating"
  // KPI — Invoices
  | "kpi-invoices-total" | "kpi-invoices-paid" | "kpi-invoices-pending" | "kpi-invoices-overdue"
  // KPI — Users
  | "kpi-users-total" | "kpi-users-active" | "kpi-users-inactive" | "kpi-users-invited"
  // KPI — Billing
  | "kpi-storage" | "kpi-api-calls" | "kpi-team-members" | "kpi-projects"
  // Card — Dashboard
  | "total-revenue" | "statistics-chart" | "global-sales"
  | "recent-orders" | "top-products" | "sales-channel" | "upgrade-cta"
  // Card — Analytics
  | "revenue-overview" | "traffic-sources" | "revenue-forecast" | "conversion-funnel"
  | "daily-orders" | "product-categories" | "geography"
  | "insight-best-day" | "insight-peak-hour" | "insight-top-channel" | "insight-highest-growth"
  // Table cards
  | "orders-table" | "products-table" | "invoices-table" | "users-table" | "reports-table" | "billing-history"
  // Sheet contents — Orders
  | "order-detail" | "edit-order" | "metric-detail"
  // Sheet contents — Reports
  | "report-detail"
  // Sheet contents — Products
  | "product-detail" | "edit-product"
  // Sheet contents — Invoices
  | "invoice-detail" | "edit-invoice"
  // Sheet contents — Users
  | "edit-user-role"
  // Dialog contents — Confirmations
  | "cancel-order" | "delete-user"
  | "discard-orders" | "discard-products" | "discard-invoices" | "discard-users" | "discard-profile" | "discard-settings"
  // Dialog contents — Forms
  | "generate-report" | "add-product" | "invite-user"
  // Dialog contents — More confirmations
  | "delete-report" | "archive-product" | "cancel-invoice" | "cancel-subscription" | "remove-payment"
  // Dialog contents — Dashboard
  | "compare-periods" | "sales-channels" | "add-sales-channel"
  // Dialog contents — Settings
  | "delete-account" | "revoke-session"
  // Sheet contents — Dashboard
  | "revenue-breakdown" | "global-sales-detail"
  // Card — Notifications
  | "notifications-list"
  // Card — Billing
  | "current-plan" | "payment-methods"
  // Card — Profile (/settings/general)
  | "profile-settings" | "password-security" | "active-sessions" | "company" | "appearance"
  // Card — Settings (/settings/notifications)
  | "delivery-preferences" | "email-notifications" | "push-notifications" | "in-app-notifications" | "webhooks"
  // Card — Auth
  | "auth-sign-in" | "auth-sign-up" | "auth-forgot-password"
  | "auth-onboarding-step-1" | "auth-onboarding-step-2" | "auth-onboarding-step-3"

const SLOT_PARENT_FIGMA: Record<WidgetParent, string> = {
  card: "Card", sheet: "Sheet", dialog: "Dialog",
}

const SLOT_CONTENT_FIGMA: Record<WidgetContent, string> = {
  // KPI — Dashboard
  "kpi-balance": "KPI Balance", "kpi-savings": "KPI Savings", "kpi-income": "KPI Income", "kpi-expenses": "KPI Expenses",
  // KPI — Analytics
  "kpi-total-revenue": "KPI Total Revenue", "kpi-total-orders": "KPI Total Orders", "kpi-net-profit": "KPI Net Profit", "kpi-avg-order": "KPI Avg Order",
  // KPI — Reports
  "kpi-total-reports": "KPI Total Reports", "kpi-completed": "KPI Completed", "kpi-processing": "KPI Processing", "kpi-scheduled": "KPI Scheduled",
  // KPI — Orders
  "kpi-orders-total": "KPI Orders Total", "kpi-orders-revenue": "KPI Orders Revenue", "kpi-orders-pending": "KPI Orders Pending", "kpi-orders-delivered": "KPI Orders Delivered",
  // KPI — Products
  "kpi-products-total": "KPI Products Total", "kpi-products-active": "KPI Products Active", "kpi-products-revenue": "KPI Products Revenue", "kpi-products-rating": "KPI Products Rating",
  // KPI — Invoices
  "kpi-invoices-total": "KPI Invoices Total", "kpi-invoices-paid": "KPI Invoices Paid", "kpi-invoices-pending": "KPI Invoices Pending", "kpi-invoices-overdue": "KPI Invoices Overdue",
  // KPI — Users
  "kpi-users-total": "KPI Users Total", "kpi-users-active": "KPI Users Active", "kpi-users-inactive": "KPI Users Inactive", "kpi-users-invited": "KPI Users Invited",
  // KPI — Billing
  "kpi-storage": "KPI Storage", "kpi-api-calls": "KPI API Calls", "kpi-team-members": "KPI Team Members", "kpi-projects": "KPI Projects",
  // Card — Dashboard
  "total-revenue": "Total Revenue", "statistics-chart": "Statistics Chart", "global-sales": "Global Sales",
  "recent-orders": "Recent Orders", "top-products": "Top Products",
  "sales-channel": "Sales Channel", "upgrade-cta": "Upgrade CTA",
  // Card — Analytics
  "revenue-overview": "Revenue Overview", "traffic-sources": "Traffic Sources", "revenue-forecast": "Revenue Forecast",
  "conversion-funnel": "Conversion Funnel", "daily-orders": "Daily Orders",
  "product-categories": "Product Categories", "geography": "Geography",
  "insight-best-day": "Insight Best Day", "insight-peak-hour": "Insight Peak Hour", "insight-top-channel": "Insight Top Channel", "insight-highest-growth": "Insight Highest Growth",
  // Tables
  "orders-table": "Orders Table", "products-table": "Products Table", "invoices-table": "Invoices Table",
  "users-table": "Users Table", "reports-table": "Reports Table", "billing-history": "Billing History",
  // Sheets
  "order-detail": "Order Detail", "edit-order": "Edit Order", "metric-detail": "Metric Detail",
  "report-detail": "Report Detail", "generate-report": "Generate Report",
  "product-detail": "Product Detail", "edit-product": "Edit Product", "add-product": "Add Product",
  "invoice-detail": "Invoice Detail", "edit-invoice": "Edit Invoice",
  "edit-user-role": "Edit User Role", "invite-user": "Invite User",
  // Dialogs
  "cancel-order": "Cancel Order", "delete-user": "Delete User",
  "discard-orders": "Discard Changes", "discard-products": "Discard Changes", "discard-invoices": "Discard Changes",
  "discard-users": "Discard Changes", "discard-profile": "Discard Changes", "discard-settings": "Discard Changes",
  "delete-report": "Delete Report", "archive-product": "Archive Product",
  "cancel-invoice": "Cancel Invoice", "cancel-subscription": "Cancel Subscription", "remove-payment": "Remove Payment",
  // Dialogs — Dashboard
  "compare-periods": "Compare Periods", "sales-channels": "Sales Channels", "add-sales-channel": "Add Sales Channel",
  // Dialogs — Settings
  "delete-account": "Delete Account", "revoke-session": "Revoke Session",
  // Sheets — Dashboard
  "revenue-breakdown": "Revenue Breakdown", "global-sales-detail": "Global Sales Detail",
  // Notifications
  "notifications-list": "Notifications List",
  // Billing
  "current-plan": "Current Plan", "payment-methods": "Payment Methods",
  // Profile
  "profile-settings": "Profile Settings", "password-security": "Password Security", "active-sessions": "Active Sessions", "company": "Company", "appearance": "Appearance",
  // Settings
  "delivery-preferences": "Delivery Preferences", "email-notifications": "Email Notifications", "push-notifications": "Push Notifications", "in-app-notifications": "In-App Notifications", "webhooks": "Webhooks",
  // Auth
  "auth-sign-in": "Auth Sign In", "auth-sign-up": "Auth Sign Up", "auth-forgot-password": "Auth Forgot Password",
  "auth-onboarding-step-1": "Auth Onboarding Step 1", "auth-onboarding-step-2": "Auth Onboarding Step 2", "auth-onboarding-step-3": "Auth Onboarding Step 3",
}

// Valid content per parent (variant restrictions)
const VALID_CONTENT: Record<WidgetParent, WidgetContent[]> = {
  card: [
    "kpi-balance", "kpi-savings", "kpi-income", "kpi-expenses",
    "kpi-total-revenue", "kpi-total-orders", "kpi-net-profit", "kpi-avg-order",
    "kpi-total-reports", "kpi-completed", "kpi-processing", "kpi-scheduled",
    "kpi-orders-total", "kpi-orders-revenue", "kpi-orders-pending", "kpi-orders-delivered",
    "kpi-products-total", "kpi-products-active", "kpi-products-revenue", "kpi-products-rating",
    "kpi-invoices-total", "kpi-invoices-paid", "kpi-invoices-pending", "kpi-invoices-overdue",
    "kpi-users-total", "kpi-users-active", "kpi-users-inactive", "kpi-users-invited",
    "kpi-storage", "kpi-api-calls", "kpi-team-members", "kpi-projects",
    "total-revenue", "statistics-chart", "global-sales",
    "recent-orders", "top-products", "sales-channel", "upgrade-cta",
    "revenue-overview", "traffic-sources", "revenue-forecast", "conversion-funnel",
    "daily-orders", "product-categories", "geography",
    "insight-best-day", "insight-peak-hour", "insight-top-channel", "insight-highest-growth",
    "orders-table", "products-table", "invoices-table", "users-table", "reports-table", "billing-history",
    "notifications-list",
    "current-plan", "payment-methods",
    "profile-settings", "password-security", "active-sessions", "company", "appearance",
    "delivery-preferences", "email-notifications", "push-notifications", "in-app-notifications", "webhooks",
    "auth-sign-in", "auth-sign-up", "auth-forgot-password",
    "auth-onboarding-step-1", "auth-onboarding-step-2", "auth-onboarding-step-3",
  ],
  sheet: ["order-detail", "edit-order", "metric-detail", "report-detail", "product-detail", "edit-product", "invoice-detail", "edit-invoice", "edit-user-role", "revenue-breakdown", "global-sales-detail"],
  dialog: ["cancel-order", "delete-user", "discard-orders", "discard-products", "discard-invoices", "discard-users", "discard-profile", "discard-settings", "generate-report", "add-product", "invite-user", "delete-report", "archive-product", "cancel-invoice", "cancel-subscription", "remove-payment", "compare-periods", "sales-channels", "add-sales-channel", "delete-account", "revoke-session"],
}

/* ── Card: KPI (all specific cards) ── */
interface SlotKPIProps { content: WidgetContent; icon?: React.ReactNode; label?: string; value?: string; change?: string; up?: boolean; description?: string; compareLabel?: string; onViewDetails?: () => void; onExport?: () => void; onViewTrend?: () => void }
/* ── Card: Total Revenue ── */
interface SlotTotalRevenueProps { content: "total-revenue"; activeCategory?: string; onCategoryChange?: (cat: string) => void; onRevenueBreakdown?: () => void; onExportCSV?: () => void; onComparePeriods?: () => void; categories?: Array<{ icon: React.ReactNode; label: string; value: string; decimal: string; change: string; up: boolean; sub: string; desc: string }> }
/* ── Card: Recent Orders ── */
interface SlotRecentOrdersProps { content: "recent-orders"; title?: string; count?: number; children: React.ReactNode; onRefresh?: () => void; onViewAll?: () => void }
/* ── Card: Top Products ── */
interface SlotTopProductsProps { content: "top-products"; title?: string; badge?: string; children: React.ReactNode; onViewAll?: () => void }
/* ── Card: Sales Channel ── */
interface SlotSalesChannelProps { content: "sales-channel"; channels: Array<{ name: string; icon: React.ReactNode; amount: string; target: string; value: number; chartType: ProgressType }>; onMenu?: () => void }
/* ── Card: Upgrade CTA ── */
interface SlotUpgradeCTAProps { content: "upgrade-cta"; title?: string; description?: string; buttonLabel?: string; onUpgrade?: () => void }
/* ── Card: Table Cards ── */
interface SlotOrdersTableProps { content: "orders-table" }
interface SlotProductsTableProps { content: "products-table" }
interface SlotInvoicesTableProps { content: "invoices-table" }
interface SlotUsersTableProps { content: "users-table" }
interface SlotReportsTableProps { content: "reports-table" }
interface SlotBillingHistoryProps { content: "billing-history" }
/* ── Card: Statistics Chart ── */
interface SlotStatisticsChartProps { content: "statistics-chart" }
/* ── Card: Global Sales ── */
interface SlotGlobalSalesProps { content: "global-sales" }
/* ── Card: Traffic Sources ── */
interface SlotTrafficSourcesProps { content: "traffic-sources" }
/* ── Card: Revenue Forecast ── */
interface SlotRevenueForecastProps { content: "revenue-forecast" }
/* ── Card: Conversion Funnel ── */
interface SlotConversionFunnelProps { content: "conversion-funnel" }
/* ── Card: Daily Orders ── */
interface SlotDailyOrdersProps { content: "daily-orders" }
/* ── Card: Geography ── */
interface SlotGeographyProps { content: "geography" }
/* ── Card: Revenue Overview ── */
interface SlotRevenueOverviewProps { content: "revenue-overview"; totalRevenue: string; channels: Array<{ name: string; amount: string; pct: number; color: string }> }
/* ── Card: Product Categories ── */
interface SlotProductCategoriesProps { content: "product-categories"; categories: Array<{ name: string; icon: React.ReactNode; value: string; pct: number }> }
/* ── Card: Key Insights (4 cards) ── */
type InsightContent = "insight-best-day" | "insight-peak-hour" | "insight-top-channel" | "insight-highest-growth"
/* ── Card: Settings — Profile ── */
interface SlotProfileSettingsProps { content: "profile-settings"; name?: string; email?: string; avatarUrl?: string; avatarFallback?: string; saving?: boolean; onNameChange?: (v: string) => void; onEmailChange?: (v: string) => void; onSave?: () => void; onUploadAvatar?: () => void }
/* ── Card: Settings — Password & Security ── */
interface SlotPasswordSecurityProps { content: "password-security"; currentPassword?: string; newPassword?: string; confirmPassword?: string; showCurrentPw?: boolean; showNewPw?: boolean; saving?: boolean; twoFactorEnabled?: boolean; onCurrentPasswordChange?: (v: string) => void; onNewPasswordChange?: (v: string) => void; onConfirmPasswordChange?: (v: string) => void; onToggleShowCurrentPw?: () => void; onToggleShowNewPw?: () => void; onChangePassword?: () => void; onToggle2FA?: (v: boolean) => void }
/* ── Card: Settings — Active Sessions ── */
interface SlotActiveSessionsProps { content: "active-sessions"; sessions?: Array<{ id: string; device: string; browser: string; location: string; lastActive: string; icon: React.ComponentType<{ className?: string }>; current: boolean }>; onRevokeSession?: (id: string) => void; onRevokeAll?: () => void }
/* ── Card: Settings — Company ── */
interface SlotCompanyProps { content: "company"; companyName?: string; companyUrl?: string; saving?: boolean; onCompanyNameChange?: (v: string) => void; onCompanyUrlChange?: (v: string) => void; onSave?: () => void }
/* ── Card: Settings — Appearance ── */
interface SlotAppearanceProps { content: "appearance"; theme?: string; language?: string; timezone?: string; onThemeChange?: (v: string) => void; onLanguageChange?: (v: string) => void; onTimezoneChange?: (v: string) => void }
/* ── Card: Notification Settings — Delivery Preferences ── */
interface SlotDeliveryPreferencesProps { content: "delivery-preferences"; digestFrequency?: string; quietHoursEnabled?: boolean; quietStart?: string; quietEnd?: string; onDigestChange?: (v: string) => void; onQuietHoursToggle?: (v: boolean) => void; onQuietStartChange?: (v: string) => void; onQuietEndChange?: (v: string) => void }
/* ── Card: Notification Settings — Email/Push/InApp Notifications ── */
type NotifSetting = { id: string; label: string; description: string; email: boolean; push: boolean; inApp: boolean }
type NotifChannel = "email" | "push" | "inApp"
interface SlotNotifChannelProps { content: "email-notifications" | "push-notifications" | "in-app-notifications"; settings?: NotifSetting[]; channel?: NotifChannel; enabledCount?: number; totalCount?: number; allEnabled?: boolean; onToggle?: (id: string) => void; onEnableAll?: () => void; quietHoursEnabled?: boolean; quietStart?: string; quietEnd?: string }
/* ── Card: Notification Settings — Webhooks ── */
interface SlotWebhooksProps { content: "webhooks"; enabled?: boolean; url?: string; saving?: boolean; onToggle?: (v: boolean) => void; onUrlChange?: (v: string) => void; onTest?: () => void; onSave?: () => void }
/* ── Sheet: Order Detail ── */
interface SlotOrderDetailProps { content: "order-detail"; orderId: string; customer: string; email?: string; avatarUrl?: string; amount: string; status: string; statusVariant?: "success" | "warning" | "destructive" | "emphasis"; time?: string; paymentMethod?: string; shippingAddress?: string; items?: Array<{ productName: string; quantity: number; unitPrice: number; total: number }>; subtotal?: number; tax?: number; total?: number; createdAt?: string; updatedAt?: string; customerId?: string }
/* ── Sheet: Edit Order ── */
interface SlotEditOrderProps { content: "edit-order"; orderId: string; customer: string; status?: string; address?: string }
/* ── Sheet: Metric Detail ── */
interface SlotMetricDetailProps { content: "metric-detail"; label: string; value: string; change: string; up?: boolean; description?: string }
/* ── Dialog: Cancel Order ── */
interface SlotCancelOrderProps { content: "cancel-order"; orderId: string; customer: string; onCancel?: () => void; onKeep?: () => void }
/* ── Dialog: Delete User ── */
interface SlotDeleteUserProps { content: "delete-user"; userName: string; userCount?: number; onDelete?: () => void; onCancel?: () => void }
/* ── Dialog: Discard Changes (per page) ── */
interface SlotDiscardChangesProps { content: "discard-orders" | "discard-products" | "discard-invoices" | "discard-users" | "discard-profile" | "discard-settings"; onDiscard?: () => void; onKeep?: () => void }
/* ── Sheet: Report Detail ── */
interface SlotReportDetailProps { content: "report-detail"; reportName: string; reportId: string; date: string; createdBy: string; format: string; size: string; status: "completed" | "processing" | "scheduled"; statusLabel: string }
/* ── Dialog: Generate Report ── */
interface SlotGenerateReportProps { content: "generate-report" }
/* ── Dialog: Delete Report ── */
interface SlotDeleteReportProps { content: "delete-report"; reportName: string }
/* ── Sheet: Product Detail ── */
interface SlotProductDetailProps { content: "product-detail"; name: string; description: string; imageUrl: string; images?: string[]; status: string; category: string; price: number; stock: number; sales: number; rating: number; createdAt: string }
/* ── Sheet: Edit Product ── */
interface SlotEditProductProps { content: "edit-product"; name: string; price: string; stock: string; status: string }
/* ── Dialog: Add Product ── */
interface SlotAddProductProps { content: "add-product" }
/* ── Dialog: Archive Product ── */
interface SlotArchiveProductProps { content: "archive-product"; productName: string }
/* ── Sheet: Invoice Detail ── */
interface SlotInvoiceDetailProps { content: "invoice-detail"; invoiceId: string; customerName: string; customerEmail: string; amount: number; tax: number; total: number; status: string; statusLabel: string; orderId: string; issuedAt: string; dueDate: string; paidAt?: string }
/* ── Sheet: Edit Invoice ── */
interface SlotEditInvoiceProps { content: "edit-invoice"; invoiceId: string; customerName: string; customerEmail: string; orderId: string; total: number; status: string; dueDate: string }
/* ── Dialog: Cancel Invoice ── */
interface SlotCancelInvoiceProps { content: "cancel-invoice"; invoiceId: string; customerName: string; total: number }
/* ── Sheet: Edit User Role ── */
interface SlotEditUserRoleProps { content: "edit-user-role"; userName: string; userEmail: string; avatarUrl?: string; avatarFallback: string; currentRole: string }
/* ── Dialog: Invite User ── */
interface SlotInviteUserProps { content: "invite-user" }
/* ── Dialog: Cancel Subscription ── */
interface SlotCancelSubscriptionProps { content: "cancel-subscription"; planName: string; billingDate: string }
/* ── Dialog: Remove Payment ── */
interface SlotRemovePaymentProps { content: "remove-payment"; cardType: string; lastFour: string }

type WidgetContentProps =
  | SlotKPIProps | SlotTotalRevenueProps | SlotStatisticsChartProps | SlotGlobalSalesProps
  | SlotRecentOrdersProps | SlotTopProductsProps | SlotSalesChannelProps | SlotUpgradeCTAProps
  | SlotRevenueOverviewProps | SlotTrafficSourcesProps | SlotRevenueForecastProps | SlotConversionFunnelProps
  | SlotDailyOrdersProps | SlotProductCategoriesProps | SlotGeographyProps
  | SlotOrdersTableProps | SlotProductsTableProps | SlotInvoicesTableProps | SlotUsersTableProps | SlotReportsTableProps | SlotBillingHistoryProps
  | SlotOrderDetailProps | SlotEditOrderProps | SlotMetricDetailProps
  | SlotReportDetailProps | SlotGenerateReportProps | SlotDeleteReportProps
  | SlotProductDetailProps | SlotEditProductProps | SlotAddProductProps | SlotArchiveProductProps
  | SlotInvoiceDetailProps | SlotEditInvoiceProps | SlotCancelInvoiceProps
  | SlotEditUserRoleProps | SlotInviteUserProps
  | SlotCancelOrderProps | SlotDeleteUserProps | SlotDiscardChangesProps
  | SlotCancelSubscriptionProps | SlotRemovePaymentProps
  | SlotProfileSettingsProps | SlotPasswordSecurityProps | SlotActiveSessionsProps | SlotCompanyProps | SlotAppearanceProps

type WidgetType = "kpi" | "chart" | "list" | "table" | "detail" | "form" | "confirmation" | "cta" | "display"
type WidgetBreakpoint = "desktop" | "tablet" | "mobile"

type WidgetProps = WidgetContentProps & {
  parent: WidgetParent
  /** Position = specific page/screen where this slot is used (e.g. "Dashboard", "Orders") */
  position?: string
  /** Breakpoint = responsive variant (desktop/tablet/mobile) */
  breakpoint?: WidgetBreakpoint
  /** Widget case = display state (default, loading, empty, etc.) for DS page showcase */
  className?: string
  /** Optional overrides — page can pass dynamic computed values instead of hardcoded defaults */
  overrideValue?: string
  overrideLabel?: string
  overrideChange?: string
  overrideUp?: boolean
  /** Children override — if provided, renders children inside Widget wrapper with figma attributes instead of default content.
   *  This allows app pages to provide full interactive content while keeping figma mapping. */
  children?: React.ReactNode
}

const TYPE_FIGMA: Record<WidgetType, string> = {
  kpi: "KPI", chart: "Chart", list: "List", table: "Table", detail: "Detail", form: "Form", confirmation: "Confirmation", cta: "CTA",
}

// Content → Type mapping
const CONTENT_TYPE: Record<WidgetContent, WidgetType> = {
  "kpi-balance": "kpi", "kpi-savings": "kpi", "kpi-income": "kpi", "kpi-expenses": "kpi",
  "kpi-total-revenue": "kpi", "kpi-total-orders": "kpi", "kpi-net-profit": "kpi", "kpi-avg-order": "kpi",
  "kpi-total-reports": "kpi", "kpi-completed": "kpi", "kpi-processing": "kpi", "kpi-scheduled": "kpi",
  "kpi-orders-total": "kpi", "kpi-orders-revenue": "kpi", "kpi-orders-pending": "kpi", "kpi-orders-delivered": "kpi",
  "kpi-products-total": "kpi", "kpi-products-active": "kpi", "kpi-products-revenue": "kpi", "kpi-products-rating": "kpi",
  "kpi-invoices-total": "kpi", "kpi-invoices-paid": "kpi", "kpi-invoices-pending": "kpi", "kpi-invoices-overdue": "kpi",
  "kpi-users-total": "kpi", "kpi-users-active": "kpi", "kpi-users-inactive": "kpi", "kpi-users-invited": "kpi",
  "kpi-storage": "kpi", "kpi-api-calls": "kpi", "kpi-team-members": "kpi", "kpi-projects": "kpi",
  "total-revenue": "kpi",
  "insight-best-day": "kpi", "insight-peak-hour": "kpi", "insight-top-channel": "kpi", "insight-highest-growth": "kpi",
  "orders-table": "table", "products-table": "table", "invoices-table": "table",
  "users-table": "table", "reports-table": "table", "billing-history": "table",
  "statistics-chart": "chart", "global-sales": "chart", "revenue-overview": "chart", "traffic-sources": "chart", "revenue-forecast": "chart",
  "conversion-funnel": "chart", "daily-orders": "chart", "geography": "chart",
  "recent-orders": "list", "top-products": "list", "sales-channel": "list", "product-categories": "list",
  "order-detail": "detail", "report-detail": "detail", "product-detail": "detail", "invoice-detail": "detail", "metric-detail": "detail",
  "edit-order": "form", "edit-product": "form", "edit-invoice": "form", "edit-user-role": "form",
  "generate-report": "form", "add-product": "form", "invite-user": "form",
  "cancel-order": "confirmation", "delete-user": "confirmation",
  "discard-orders": "confirmation", "discard-products": "confirmation", "discard-invoices": "confirmation",
  "discard-users": "confirmation", "discard-profile": "confirmation", "discard-settings": "confirmation",
  "delete-report": "confirmation", "archive-product": "confirmation", "cancel-invoice": "confirmation",
  "cancel-subscription": "confirmation", "remove-payment": "confirmation",
  "compare-periods": "detail", "sales-channels": "detail", "add-sales-channel": "form",
  "delete-account": "confirmation", "revoke-session": "confirmation",
  "revenue-breakdown": "detail", "global-sales-detail": "detail",
  "notifications-list": "list",
  "current-plan": "detail", "payment-methods": "detail",
  "profile-settings": "form", "password-security": "form", "active-sessions": "list", "company": "form", "appearance": "display",
  "delivery-preferences": "display", "email-notifications": "display", "push-notifications": "display", "in-app-notifications": "display", "webhooks": "form",
  "auth-sign-in": "form", "auth-sign-up": "form", "auth-forgot-password": "form",
  "auth-onboarding-step-1": "form", "auth-onboarding-step-2": "form", "auth-onboarding-step-3": "form",
  "upgrade-cta": "cta",
}

// KPI preset data — each specific card with its real values from the web app
// KPI styles: "dashboard" = Thumbnail circle sm outline + label + menu + sparkline + change%
//              "management" = Thumbnail icon color=semantic + KPI value large + label below (NO change%, NO sparkline)
//              "billing" = Thumbnail icon color=semantic + KPI value + progress bar + used/total
type KpiStyle = "dashboard" | "analytics" | "management" | "billing"
type KpiEntry = { icon: React.ReactNode; label: string; value: string; change: string; up: boolean; color: string; style: KpiStyle; used?: number; total?: number; unit?: string; spark?: number[] }

const KPI_DATA: Partial<Record<WidgetContent, KpiEntry>> = {
  // Dashboard — circle outline thumbnails + sparkline + change%
  "kpi-balance": { icon: <DollarSign className="size-[14px]" />, label: "Current Balance", value: "$7,000.75", change: "+34.5%", up: true, color: "outline", style: "dashboard" },
  "kpi-savings": { icon: <PiggyBank className="size-[14px]" />, label: "Savings", value: "$5,300.50", change: "+12.01%", up: true, color: "outline", style: "dashboard" },
  "kpi-income": { icon: <BadgeDollarSign className="size-[14px]" />, label: "Income", value: "$28,750.75", change: "+7.76%", up: true, color: "outline", style: "dashboard" },
  "kpi-expenses": { icon: <Receipt className="size-[14px]" />, label: "Expenses", value: "$21,450.00", change: "-8.12%", up: false, color: "outline", style: "dashboard" },
  // Analytics — label+icon top, sp-kpi-lg value, change + "vs last year" + SVG sparkline
  "kpi-total-revenue": { icon: <DollarSign className="size-[14px] text-muted-foreground" />, label: "Total Revenue", value: "$1,161,330", change: "+14.2%", up: true, color: "outline", style: "analytics", spark: [68400, 72100, 81200, 76800, 89500, 95200, 102500, 98800, 108400, 115800, 124200, 128430] },
  "kpi-total-orders": { icon: <ShoppingCart className="size-[14px] text-muted-foreground" />, label: "Total Orders", value: "35,692", change: "+8.7%", up: true, color: "outline", style: "analytics", spark: [2100, 2300, 2800, 2600, 3100, 3300, 3500, 3200, 3600, 3800, 4000, 4200] },
  "kpi-net-profit": { icon: <TrendingUp className="size-[14px] text-muted-foreground" />, label: "Net Profit", value: "$899,100", change: "+18.6%", up: true, color: "outline", style: "analytics", spark: [52000, 55000, 63000, 59000, 69000, 74000, 80000, 77000, 85000, 90000, 97000, 100430] },
  "kpi-avg-order": { icon: <Target className="size-[14px] text-muted-foreground" />, label: "Avg. Order Value", value: "$33.42", change: "-2.1%", up: false, color: "outline", style: "analytics", spark: [32.6, 31.3, 29.0, 29.5, 28.9, 28.8, 29.3, 30.9, 30.1, 30.5, 31.1, 30.6] },
  // Reports — management style (semantic colors, no change%)
  "kpi-total-reports": { icon: <FileText className="size-[18px]" />, label: "Total Reports", value: "16", change: "", up: true, color: "primary", style: "management" },
  "kpi-completed": { icon: <CheckCircle2 className="size-[18px]" />, label: "Completed", value: "11", change: "", up: true, color: "success", style: "management" },
  "kpi-processing": { icon: <Clock className="size-[18px]" />, label: "Processing", value: "2", change: "", up: true, color: "warning", style: "management" },
  "kpi-scheduled": { icon: <CalendarClock className="size-[18px]" />, label: "Scheduled", value: "3", change: "", up: true, color: "default", style: "management" },
  // Orders — management style
  "kpi-orders-total": { icon: <ShoppingCart className="size-[18px]" />, label: "Total Orders", value: "87", change: "", up: true, color: "primary", style: "management" },
  "kpi-orders-revenue": { icon: <DollarSign className="size-[18px]" />, label: "Revenue", value: "$567.2K", change: "", up: true, color: "success", style: "management" },
  "kpi-orders-pending": { icon: <Clock className="size-[18px]" />, label: "Pending", value: "12", change: "", up: false, color: "warning", style: "management" },
  "kpi-orders-delivered": { icon: <PackageCheck className="size-[18px]" />, label: "Delivered", value: "65", change: "", up: true, color: "primary", style: "management" },
  // Products — management style
  "kpi-products-total": { icon: <Package className="size-[18px]" />, label: "Total Products", value: "48", change: "", up: true, color: "primary", style: "management" },
  "kpi-products-active": { icon: <Package className="size-[18px]" />, label: "Active", value: "42", change: "", up: true, color: "success", style: "management" },
  "kpi-products-revenue": { icon: <DollarSign className="size-[18px]" />, label: "Total Revenue", value: "$8.3M", change: "", up: true, color: "primary", style: "management" },
  "kpi-products-rating": { icon: <TrendingUp className="size-[18px]" />, label: "Avg Rating", value: "4.7", change: "", up: true, color: "warning", style: "management" },
  // Invoices — management style
  "kpi-invoices-total": { icon: <FileText className="size-[18px]" />, label: "Total Invoices", value: "16", change: "", up: true, color: "primary", style: "management" },
  "kpi-invoices-paid": { icon: <CheckCircle2 className="size-[18px]" />, label: "Paid", value: "$4,821", change: "", up: true, color: "success", style: "management" },
  "kpi-invoices-pending": { icon: <Clock className="size-[18px]" />, label: "Pending", value: "$1,290", change: "", up: false, color: "warning", style: "management" },
  "kpi-invoices-overdue": { icon: <AlertTriangle className="size-[18px]" />, label: "Overdue", value: "$456", change: "", up: false, color: "destructive", style: "management" },
  // Users — management style
  "kpi-users-total": { icon: <Users className="size-[18px]" />, label: "Total Users", value: "24", change: "", up: true, color: "primary", style: "management" },
  "kpi-users-active": { icon: <UserCheck className="size-[18px]" />, label: "Active", value: "19", change: "", up: true, color: "success", style: "management" },
  "kpi-users-inactive": { icon: <UserX className="size-[18px]" />, label: "Inactive", value: "3", change: "", up: false, color: "default", style: "management" },
  "kpi-users-invited": { icon: <Mail className="size-[18px]" />, label: "Invited", value: "2", change: "", up: true, color: "primary", style: "management" },
  // Billing — progress bar style
  "kpi-storage": { icon: <HardDrive className="size-[18px]" />, label: "Storage", value: "32.4 GB", change: "", up: true, color: "primary", style: "billing", used: 32.4, total: 100, unit: "GB" },
  "kpi-api-calls": { icon: <BarChart3 className="size-[18px]" />, label: "API Calls", value: "847K", change: "", up: true, color: "success", style: "billing", used: 847000, total: 1000000, unit: "calls" },
  "kpi-team-members": { icon: <Users className="size-[18px]" />, label: "Team Members", value: "12", change: "", up: true, color: "primary", style: "billing", used: 12, total: 50, unit: "seats" },
  "kpi-projects": { icon: <Zap className="size-[18px]" />, label: "Projects", value: "8", change: "", up: true, color: "warning", style: "billing", used: 8, total: -1, unit: "projects" },
}

const BREAKPOINT_FIGMA: Record<WidgetBreakpoint, string> = {
  desktop: "Desktop", tablet: "Tablet", mobile: "Mobile",
}

function Widget(props: WidgetProps) {
  const { parent, content, position, breakpoint = "desktop", className, overrideValue, overrideLabel, overrideChange, overrideUp, children } = props
  const figmaParent = SLOT_PARENT_FIGMA[parent]
  const figmaContent = SLOT_CONTENT_FIGMA[content]
  const figmaPosition = position || "Default"
  const figmaBreakpoint = BREAKPOINT_FIGMA[breakpoint]
  const figmaType = TYPE_FIGMA[CONTENT_TYPE[content]]

  // Helper — pass-through for chart slots (no header wrapping needed, content has its own layout)
  const renderCardSlot = (_name: string, jsx: React.ReactNode) => jsx

  /* ═══ SLOT BODY DEFAULT RENDERING — Configs ═══ */

  // 1. Sparkline data for KPI cards (analytics style)
  const SPARK: Record<string, { v: number }[]> = {
    "kpi-balance": [{ v: 45 }, { v: 52 }, { v: 48 }, { v: 61 }, { v: 55 }, { v: 68 }, { v: 70 }],
    "kpi-savings": [{ v: 30 }, { v: 35 }, { v: 38 }, { v: 42 }, { v: 40 }, { v: 48 }, { v: 53 }],
    "kpi-income": [{ v: 200 }, { v: 210 }, { v: 195 }, { v: 240 }, { v: 260 }, { v: 255 }, { v: 287 }],
    "kpi-expenses": [{ v: 180 }, { v: 190 }, { v: 200 }, { v: 215 }, { v: 210 }, { v: 220 }, { v: 214 }],
  }

  // 2. Sparkline colors (CSS variables)

  // Children override — app pages provide full interactive content, Widget wraps with figma attrs
  if (children) {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        {children}
      </div>
    )
  }

  /* ═══ CARD SLOTS ═══ */

  // KPI cards — 3 styles: dashboard (sparkline), management (simple), billing (progress bar)
  const _kpiRaw = KPI_DATA[content]
  // Apply optional overrides from page props
  const kpiData = _kpiRaw ? {
    ..._kpiRaw,
    value: overrideValue ?? _kpiRaw.value,
    label: overrideLabel ?? _kpiRaw.label,
    change: overrideChange ?? _kpiRaw.change,
    up: overrideUp ?? _kpiRaw.up,
  } : undefined
  if (kpiData) {
    const fAttrs = figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })

    // Analytics style: Header (Thumbnail + Label + Menu) INSIDE Slot Body + Value Row + Sparkline
    if (kpiData.style === "analytics") {
      // Loading case
      const spark = kpiData.spark || []
      const sw = 80, sh = 28
      const sMin = Math.min(...spark), sMax = Math.max(...spark), sRange = sMax - sMin || 1
      const points = spark.map((v, i) => `${(i / (spark.length - 1)) * sw},${sh - ((v - sMin) / sRange) * sh}`).join(" ")
      const areaPath = `M0,${sh} ` + spark.map((v, i) => `L${(i / (spark.length - 1)) * sw},${sh - ((v - sMin) / sRange) * sh}`).join(" ") + ` L${sw},${sh} Z`
      const endPointX = sw
      const endPointY = sh - ((spark[spark.length - 1] - sMin) / sRange) * sh
      const sColor = kpiData.up ? "var(--color-success)" : "var(--color-destructive)"
      return (
        <div {...fAttrs} className={cn("flex flex-col", className)}>
          {/* Slot: gap-md, fill width */}
          <div className="flex flex-col gap-md w-full">
            {/* Header: Thumbnail + Label + Menu Button */}
            <div className="flex items-center gap-sm">
              {/* Left: Thumbnail + Label */}
              <div className="flex items-center gap-sm flex-1 min-w-0">
                <Thumbnail type="icon" size="sm" shape="square" color="outline" icon={kpiData.icon} />
                <p className="sp-label text-muted-foreground truncate flex-1">{kpiData.label}</p>
              </div>
              {/* Menu Button */}
              <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground shrink-0 h-6 w-6 p-0" aria-label="More options"><Ellipsis className="size-[12px]" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Eye className="size-[14px]" /> View Details</DropdownMenuItem><DropdownMenuItem><Download className="size-[14px]" /> Export CSV</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
            </div>
            {/* Value Row: Values + Sparkline */}
            <div className="flex items-end gap-sm">
              {/* Values */}
              <div className="flex flex-col gap-2xs flex-1">
                <p className="sp-kpi-sm text-foreground">{kpiData.value}</p>
                <div className="flex items-center gap-4xs">
                  {kpiData.up ? <ArrowUpRight className="size-[12px] text-success" /> : <ArrowDownRight className="size-[12px] text-destructive" />}
                  <span className={cn("sp-caption font-semibold", kpiData.up ? "text-success" : "text-destructive")}>{kpiData.change}</span>
                </div>
              </div>
              {/* Sparkline */}
              <svg width={sw} height={sh} viewBox={`0 0 ${sw} ${sh}`} className="shrink-0" fill="none">
                <path d={areaPath} fill={sColor} opacity={0.08} />
                <polyline points={points} stroke={sColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} fill="none" />
                <circle cx={endPointX} cy={endPointY} r={2} fill={sColor} />
              </svg>
            </div>
          </div>
        </div>
      )
    }

    // Management style: Thumbnail(icon, semantic color) + large KPI value + label below
    if (kpiData.style === "management") {
      return (
        <div {...fAttrs} className={cn("flex items-center gap-md", className)}>
          <Thumbnail type="icon" color={kpiData.color as any} icon={kpiData.icon} />
          <div>
            <p className="sp-kpi-md text-foreground">{kpiData.value}</p>
            <p className="sp-caption text-muted-foreground">{kpiData.label}</p>
          </div>
        </div>
      )
    }

    // Billing style: Thumbnail(icon, semantic color) + value + progress bar + used/total
    if (kpiData.style === "billing") {
      const pct = kpiData.total && kpiData.total > 0 ? Math.round((kpiData.used! / kpiData.total) * 100) : 0
      const totalLabel = kpiData.total === -1 ? "Unlimited" : `${kpiData.total?.toLocaleString()} ${kpiData.unit}`
      return (
        <div {...fAttrs} className={cn("flex flex-col gap-sm", className)}>
          <div className="flex items-center gap-md">
            <Thumbnail type="icon" color={kpiData.color as any} icon={kpiData.icon} />
            <div className="flex-1 min-w-0">
              <p className="sp-kpi-md text-foreground">{kpiData.value}</p>
              <p className="sp-caption text-muted-foreground">{kpiData.label}</p>
            </div>
          </div>
          <Progress value={pct} className="h-1.5" />
          <p className="sp-caption text-muted-foreground">of {totalLabel}</p>
        </div>
      )
    }

    // Dashboard style: Thumbnail(circle, sm, outline) + label + dropdown menu + value + change% + tooltip
    const { description: kpiDesc, compareLabel: kpiCompare, onViewDetails: kpiOnView, onExport: kpiOnExport, onViewTrend: kpiOnTrend } = props as Partial<SlotKPIProps>
    return (
      <div {...fAttrs} className={cn("flex flex-col gap-md", className)}>
        <div className="flex items-center gap-sm">
          {kpiDesc ? (
            <TT><TooltipTrigger asChild><Thumbnail type="icon" shape="circle" size="sm" color="outline" icon={kpiData.icon} className="cursor-help" /></TooltipTrigger><TooltipContent side="bottom">{kpiDesc}</TooltipContent></TT>
          ) : (
            <Thumbnail type="icon" shape="circle" size="sm" color="outline" icon={kpiData.icon} />
          )}
          <span className="sp-label text-muted-foreground truncate flex-1">{kpiData.label}</span>
          {(kpiOnView || kpiOnExport || kpiOnTrend) ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground shrink-0" aria-label="More options"><MoreHorizontal className="size-[14px]" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {kpiOnView && <DropdownMenuItem onClick={kpiOnView}><Eye className="size-[14px]" /> View Details</DropdownMenuItem>}
                {kpiOnExport && <DropdownMenuItem onClick={kpiOnExport}><Download className="size-[14px]" /> Export</DropdownMenuItem>}
                {kpiOnTrend && <DropdownMenuItem onClick={kpiOnTrend}><TrendingUp className="size-[14px]" /> View Trend</DropdownMenuItem>}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground shrink-0" aria-label="More options"><MoreHorizontal className="size-[14px]" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Eye className="size-[14px]" /> View Details</DropdownMenuItem><DropdownMenuItem><Download className="size-[14px]" /> Export</DropdownMenuItem><DropdownMenuItem><TrendingUp className="size-[14px]" /> View Trend</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          )}
        </div>
        <div className="flex flex-col gap-2xs">
          <span className="sp-kpi-sm text-foreground leading-none">{kpiData.value}</span>
          {kpiData.change && (
            kpiCompare ? (
              <TT><TooltipTrigger asChild>
                <span className={cn("sp-caption font-medium flex items-center gap-4xs cursor-help", kpiData.up ? "text-success" : "text-destructive")}>
                  {kpiData.up ? <ArrowUpRight className="size-[12px]" /> : <ArrowDownRight className="size-[12px]" />}
                  {kpiData.change}
                </span>
              </TooltipTrigger><TooltipContent>{kpiCompare}</TooltipContent></TT>
            ) : (
              <span className={cn("sp-caption font-medium flex items-center gap-4xs", kpiData.up ? "text-success" : "text-destructive")}>
                {kpiData.up ? <ArrowUpRight className="size-[12px]" /> : <ArrowDownRight className="size-[12px]" />}
                {kpiData.change}
              </span>
            )
          )}
        </div>
      </div>
    )
  }

  // ── Non-KPI loading skeletons (from DS page renderSlotBody) ──
  if (content === "total-revenue") {
    const { activeCategory: trActive = "Online", onCategoryChange: trOnCat, onRevenueBreakdown, onExportCSV, onComparePeriods } = props as Partial<SlotTotalRevenueProps> & { parent: "card" }
    const trCatData: Record<string, { main: string; dec: string; change: string; up: boolean; sub: string; desc: string }> = {
      Online: { main: "34,218", dec: ".40", change: "+12.3%", up: true, sub: "Online Sales", desc: "Web store & marketplace channels" },
      Retail: { main: "28,764", dec: ".85", change: "+8.7%", up: true, sub: "Retail Sales", desc: "In-store & point-of-sale revenue" },
      Wholesale: { main: "21,247", dec: ".25", change: "+5.2%", up: true, sub: "Wholesale Sales", desc: "B2B & bulk order transactions" },
    }
    const trD = trCatData[trActive] || trCatData.Online
    const trCats = [
      { icon: <Globe className="size-[18px]" />, label: "Online", value: "$34.2k" },
      { icon: <Store className="size-[18px]" />, label: "Retail", value: "$28.8k" },
      { icon: <Warehouse className="size-[18px]" />, label: "Wholesale", value: "$21.2k" },
    ]
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-md", breakpoint === "desktop" && "h-full", className)}>
        <div className="flex items-center">
          <div className="flex-1 min-w-0">
            <p className="sp-body-semibold text-foreground truncate">Total Revenue</p>
            <p className="sp-caption text-muted-foreground truncate mt-3xs">All-time gross revenue.</p>
          </div>
          {(onRevenueBreakdown || onExportCSV || onComparePeriods) ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="ghost" size="xs" className="sp-caption text-muted-foreground gap-2xs shrink-0">Details <Plus className="size-[12px]" /></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onRevenueBreakdown && <DropdownMenuItem onClick={onRevenueBreakdown}><BarChart3 className="size-[14px]" /> Revenue Breakdown</DropdownMenuItem>}
                {onExportCSV && <DropdownMenuItem onClick={onExportCSV}><Download className="size-[14px]" /> Export CSV</DropdownMenuItem>}
                {onComparePeriods && <DropdownMenuItem onClick={onComparePeriods}><TrendingUp className="size-[14px]" /> Compare Periods</DropdownMenuItem>}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="ghost" size="xs" className="sp-caption text-muted-foreground gap-2xs shrink-0">Details <Plus className="size-[12px]" /></Button>
          )}
        </div>
        <div className="mt-auto">
          <div className="flex items-baseline gap-xs">
            <span className="sp-kpi-lg text-foreground leading-none">{trD.main}</span>
            <span className="sp-body text-muted-foreground">{trD.dec}</span>
            <span className="sp-label text-muted-foreground ml-2xs">USD</span>
          </div>
          <div className="flex items-center gap-sm mt-xs">
            <p className="sp-caption text-muted-foreground">{trD.sub}</p>
            <span className={cn("sp-caption font-medium flex items-center gap-4xs", trD.up ? "text-success" : "text-destructive")}>
              {trD.up ? <ArrowUpRight className="size-[10px]" /> : <ArrowDownRight className="size-[10px]" />}
              {trD.change}
            </span>
          </div>
          <p className="sp-caption text-muted-foreground mt-2xs">{trD.desc}</p>
        </div>
        <div className="flex items-center gap-sm">
          {trCats.map((cat) => (
            <button
              key={cat.label}
              onClick={trOnCat ? () => trOnCat(cat.label) : undefined}
              className={cn("flex-1 flex flex-col items-center gap-xs py-sm rounded-xl border transition-all",
                trActive === cat.label ? "border-border bg-background dark:border-border-subtle dark:bg-outline-hover" : "border-transparent bg-surface-inset hover:bg-muted dark:bg-surface-inset dark:hover:bg-surface-raised"
              )}
            >
              <span className={cn("size-[18px]", trActive === cat.label ? "text-foreground" : "text-muted-foreground")}>{cat.icon}</span>
              <span className={cn("sp-caption", trActive === cat.label ? "text-foreground" : "text-muted-foreground")}>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (content === "recent-orders") {
    const { title = "Recent Orders", count = 6, children: roChildren, onRefresh, onViewAll } = props as Partial<SlotRecentOrdersProps> & { parent: "card" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex items-start gap-sm mb-md">
          <div className="flex-1 flex items-center gap-sm min-w-0">
            <h3 className="sp-h4 text-foreground">{title}</h3>
            <Badge variant="default" level="secondary" size="sm">{count}</Badge>
          </div>
          <div className="flex items-center gap-xs shrink-0">
            <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground" onClick={onRefresh}><RefreshCw className="size-[13px]" /></Button>
            <span className="sp-label text-muted-foreground flex items-center gap-3xs cursor-pointer" onClick={onViewAll}>View all <ArrowRight className="size-sm" /></span>
          </div>
        </div>
        {roChildren || (
          <div className="flex flex-col">
            {[
              { avatarUrl: "https://i.pravatar.cc/80?img=5", avatarFallback: "EZ", title: "Emily Zhang", orderId: "#SP-4821", time: "2 min ago", amount: "$284.00", status: "Delivered" as const, statusVariant: "success" as const },
              { avatarUrl: "https://i.pravatar.cc/80?img=12", avatarFallback: "MJ", title: "Marcus Johnson", orderId: "#SP-4820", time: "18 min ago", amount: "$156.00", status: "Shipped" as const, statusVariant: "emphasis" as const },
              { avatarUrl: "https://i.pravatar.cc/80?img=9", avatarFallback: "SP", title: "Sofia Petrov", orderId: "#SP-4819", time: "34 min ago", amount: "$432.00", status: "Processing" as const, statusVariant: "warning" as const },
              { avatarUrl: "https://i.pravatar.cc/80?img=33", avatarFallback: "DP", title: "Daniel Park", orderId: "#SP-4818", time: "1h ago", amount: "$89.00", status: "Delivered" as const, statusVariant: "success" as const },
            ].map((o) => (
              <DropdownMenu key={o.orderId}>
                <DropdownMenuTrigger asChild>
                  <div className="cursor-pointer"><ListItem type="order" {...o} /></div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem><Eye className="size-[14px]" /> View Details</DropdownMenuItem>
                  <DropdownMenuItem><Package className="size-[14px]" /> Track Shipment</DropdownMenuItem>
                  <DropdownMenuItem><Printer className="size-[14px]" /> Print Invoice</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem><ExternalLink className="size-[14px]" /> Contact Customer</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (content === "top-products") {
    const { title = "Top Products", badge = "Trending", children: tpChildren, onViewAll } = props as Partial<SlotTopProductsProps> & { parent: "card" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex items-start gap-sm mb-md">
          <div className="flex-1 flex items-center gap-sm min-w-0">
            <h3 className="sp-h4 text-foreground">{title}</h3>
            {badge && <Badge variant="success" level="secondary" size="sm"><TrendingUp className="size-[10px]" /> {badge}</Badge>}
          </div>
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground shrink-0" aria-label="More options"><MoreHorizontal className="size-[14px]" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onClick={onViewAll}><Eye className="size-[14px]" /> View All Products</DropdownMenuItem><DropdownMenuItem><Download className="size-[14px]" /> Export Report</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem><Filter className="size-[14px]" /> Filter by Category</DropdownMenuItem><DropdownMenuItem><Calendar className="size-[14px]" /> Change Period</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
        </div>
        {tpChildren || (
          <div className="flex flex-col">
            {[
              { imageUrl: "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp", title: "Apple AirPods Pro", sales: "1,842 sold", price: "$249.99", growth: "+18.3%", showStar: true, stock: "234 units" },
              { imageUrl: "https://cdn.dummyjson.com/product-images/mens-watches/rolex-datejust/1.webp", title: "Rolex Datejust", sales: "1,456 sold", price: "$4,999.99", growth: "+12.1%", stock: "567 units" },
              { imageUrl: "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp", title: "Nike Air Jordan 1", sales: "1,234 sold", price: "$179.99", growth: "+8.7%", stock: "892 units" },
              { imageUrl: "https://cdn.dummyjson.com/product-images/laptops/apple-macbook-pro-14-inch-space-grey/1.webp", title: 'MacBook Pro 14"', sales: "986 sold", price: "$1,999.99", growth: "+25.4%", stock: "128 units" },
            ].map((p) => (
              <DropdownMenu key={p.title}>
                <DropdownMenuTrigger asChild>
                  <div className="cursor-pointer"><ListItem type="product" imageUrl={p.imageUrl} title={p.title} sales={p.sales} price={p.price} growth={p.growth} showStar={p.showStar} /></div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem><Eye className="size-[14px]" /> View Product</DropdownMenuItem>
                  <DropdownMenuItem><BarChart3 className="size-[14px]" /> Sales Analytics</DropdownMenuItem>
                  <DropdownMenuItem><Package className="size-[14px]" /> Stock: {p.stock}</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive"><Trash2 className="size-[14px]" /> Remove from List</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (content === "sales-channel") {
    const { channels, onMenu } = props as Partial<SlotSalesChannelProps> & { parent: "card" }
    const scData = channels && channels.length > 0 ? channels : [
      { name: "Online Store", icon: <ShoppingCart className="size-[14px]" />, amount: "$57,794", target: "$120,000", value: 48, chartType: "chart-1" as ProgressType },
      { name: "Marketplace", icon: <Store className="size-[14px]" />, amount: "$32,108", target: "$80,000", value: 40, chartType: "chart-2" as ProgressType },
      { name: "Social Media", icon: <Smartphone className="size-[14px]" />, amount: "$23,117", target: "$50,000", value: 46, chartType: "chart-3" as ProgressType },
      { name: "Wholesale", icon: <Package className="size-[14px]" />, amount: "$15,412", target: "$40,000", value: 39, chartType: "chart-4" as ProgressType },
    ]
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex items-start gap-sm mb-md">
          <div className="flex-1 min-w-0">
            <h3 className="sp-h4 text-foreground">Sales Channels</h3>
          </div>
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground shrink-0" aria-label="More options"><MoreHorizontal className="size-[14px]" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem onClick={onMenu}><Eye className="size-[14px]" /> Manage Channels</DropdownMenuItem><DropdownMenuItem><Download className="size-[14px]" /> Export Data</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem><Store className="size-[14px]" /> Add Channel</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
        </div>
        <div className="flex flex-col">
          {scData.map((ch) => (
            <div key={ch.name} className="py-xs">
              <div className="flex items-center gap-sm mb-xs">
                <Thumbnail type="icon" size="sm" color="surface" icon={ch.icon} />
                <div className="flex-1 min-w-0">
                  <p className="sp-body-medium text-foreground">{ch.name}</p>
                </div>
                <div className="flex items-baseline gap-3xs shrink-0">
                  <span className="sp-data text-foreground font-semibold">{ch.amount}</span>
                  <span className="sp-data-sm text-muted-foreground">/{ch.target}</span>
                </div>
              </div>
              <Progress value={ch.value} type={ch.chartType} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (content === "upgrade-cta") {
    const { title = "Advanced Analytics Suite", description = "Deeper insights, real-time reports & predictions", buttonLabel = "Upgrade", onUpgrade } = props as SlotUpgradeCTAProps & { parent: "card" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("relative flex flex-col gap-md", className)}>
        <div className="flex items-center gap-xs">
          <ShopPulseLogo size={28} {...figma("Logo", { Type: "Icon", Size: "Default" })} />
          <span className="sp-body-semibold text-primary-foreground">ShopPulse</span>
        </div>
        <div className="flex flex-col gap-xs">
          <h3 className="sp-h3 text-primary-foreground leading-tight">{title}</h3>
          <p className="sp-body text-primary-foreground">{description}</p>
        </div>
        <Button variant="special" className="w-full" onClick={onUpgrade}>{buttonLabel}</Button>
      </div>
    )
  }

  if (content === "revenue-overview") {
    // DS page hardcoded data for revenue-overview
    const dsChannels = [{ name: "Online Store", amount: "$522K", pct: 45, color: "chart-1" }, { name: "Retail", amount: "$325K", pct: 28, color: "chart-2" }, { name: "Wholesale", amount: "$209K", pct: 18, color: "chart-3" }, { name: "Services", amount: "$105K", pct: 9, color: "chart-4" }]
    // Support both DS page (hardcoded) and web app usage (props-driven)
    const { totalRevenue = "$1,161,330", channels = dsChannels } = props as Partial<SlotRevenueOverviewProps> & { parent: "card" }
    const total = channels.reduce((s: number, c: { pct: number }) => s + c.pct, 0) || 100
    return renderCardSlot(
      "revenue-overview",
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <p className="sp-kpi-lg text-foreground">{totalRevenue}</p>
        <div className="flex gap-3xs h-[12px]">
          {channels.map((s, i) => (
            <div key={i} className="h-full rounded-sm flex-1" style={{ backgroundColor: `var(--color-${s.color})` }} />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg mt-auto">
          {channels.map(ch => (
            <div key={ch.name} className="flex flex-col gap-3xs">
              <div className="flex items-center gap-xs">
                <span className="size-[8px] rounded-sm shrink-0" style={{ backgroundColor: `var(--color-${ch.color})` }} />
                <span className="sp-caption text-muted-foreground">{ch.name}</span>
              </div>
              <div className="flex items-baseline gap-xs">
                <span className="sp-h4 text-foreground">{ch.amount}</span>
                <span className="sp-caption text-muted-foreground">{ch.pct}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (content === "product-categories") {
    // DS page hardcoded data for product-categories
    const catData = [{ name: "Electronics", icon: ShoppingCart, value: 38200, pct: 31, color: "chart-1" }, { name: "Clothing", icon: Target, value: 28400, pct: 23, color: "chart-2" }, { name: "Home & Garden", icon: BarChart3, value: 22100, pct: 18, color: "chart-3" }, { name: "Sports", icon: Sparkles, value: 18600, pct: 15, color: "chart-5" }]
    const maxVal = Math.max(...catData.map(c => c.value))
    const palette = ["chart-1", "chart-2", "chart-3", "chart-5", "chart-4"]

    // Support both DS page (hardcoded) and web app usage (props-driven)
    const { categories = catData } = props as Partial<SlotProductCategoriesProps> & { parent: "card" }

    return renderCardSlot(
      "product-categories",
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        {categories.map((cat, i) => {
          const catItem = catData[i] || cat
          const Icon = "icon" in catItem ? (catItem.icon as any) : ShoppingCart
          return (
            <div key={cat.name} className="group py-xs">
              <div className="flex items-center gap-sm mb-xs">
                <Thumbnail type="icon" size="sm" color="surface" icon={<Icon className="size-[14px]" />} />
                <div className="flex-1 min-w-0"><p className="sp-body-medium text-foreground">{cat.name}</p></div>
                <div className="flex items-baseline gap-3xs">
                  <span className="sp-data text-foreground font-semibold">${(catItem.value / 1000).toFixed(1)}k</span>
                  <span className="sp-data-sm text-muted-foreground">{catItem.pct}%</span>
                </div>
              </div>
              <Progress value={(catItem.value / maxVal) * 100} type={catItem.color as ProgressType}  />
            </div>
          )
        })}
      </div>
    )
  }

  // 4 Key Insight cards — matches web analytics INSIGHTS
  const INSIGHTS_DATA: Record<InsightContent, { label: string; value: string; detail: string; icon: React.ReactNode; change: string }> = {
    "insight-best-day": { label: "Best Selling Day", value: "Friday", detail: "189 avg orders", icon: <BarChart3 className="size-[16px] text-muted-foreground" />, change: "+8.0%" },
    "insight-peak-hour": { label: "Peak Hour", value: "11:00 AM", detail: "740 visitors", icon: <Eye className="size-[16px] text-muted-foreground" />, change: "+22%" },
    "insight-top-channel": { label: "Top Channel", value: "Online Store", detail: "45% of revenue", icon: <ShoppingCart className="size-[16px] text-muted-foreground" />, change: "+12.4%" },
    "insight-highest-growth": { label: "Highest Growth", value: "Q1 2026", detail: "32.1% QoQ", icon: <TrendingUp className="size-[16px] text-muted-foreground" />, change: "+3.6%" },
  }
  const insightD = INSIGHTS_DATA[content as InsightContent]
  if (insightD) {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-sm", className)}>
        <div className="flex items-center gap-sm">
          <div className="flex-1">{insightD.icon}</div>
          <span className="inline-flex items-center gap-4xs sp-caption font-semibold text-success">
            <ArrowUpRight className="size-[11px]" /> {insightD.change}
          </span>
        </div>
        <div>
          <p className="sp-h4 text-foreground">{insightD.value}</p>
          <p className="sp-caption text-muted-foreground mt-3xs">{insightD.label}</p>
          <p className="sp-data-sm text-muted-foreground mt-4xs">{insightD.detail}</p>
        </div>
      </div>
    )
  }

  if (content === "statistics-chart") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        {/* Slot: gap-md, fill width */}
        <div className="flex flex-col gap-md w-full">
          {/* Header: Icon + Label + Menu Button */}
          <div className="flex items-center gap-sm">
            {/* Left: Thumbnail + Label */}
            <div className="flex items-center gap-sm flex-1 min-w-0">
              <Thumbnail type="icon" size="sm" color="default" icon={<BarChart3 className="size-[14px]" />} />
              <span className="sp-label text-muted-foreground truncate flex-1">Statistics</span>
            </div>
            {/* Menu Button */}
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground" aria-label="More options"><MoreHorizontal className="size-[14px]" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Download className="size-[14px]" /> Export as PNG</DropdownMenuItem><DropdownMenuItem><Copy className="size-[14px]" /> Copy Data</DropdownMenuItem><DropdownMenuItem><FileText className="size-[14px]" /> Generate Report</DropdownMenuItem><DropdownMenuItem><BarChart3 className="size-[14px]" /> View in Analytics</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          </div>
          {/* Content */}
          <div className="rounded-xl border border-border bg-surface-inset h-[240px] flex items-center justify-center">
            <div className="flex flex-col items-center gap-sm text-muted-foreground">
              <BarChart3 className="size-[32px]" />
              <p className="sp-caption">Stacked Bar Chart</p>
              <p className="sp-micro text-muted-foreground">Online · Retail · Wholesale · Services</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (content === "global-sales") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex items-center gap-sm mb-md">
          <div className="flex-1 flex items-center gap-sm min-w-0">
            <h3 className="sp-h4 text-foreground">Global Sales</h3>
            <Badge variant="success" level="secondary" size="sm">8 regions</Badge>
          </div>
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground shrink-0" aria-label="More options"><MoreHorizontal className="size-[14px]" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Eye className="size-[14px]" /> Full Map View</DropdownMenuItem><DropdownMenuItem><Download className="size-[14px]" /> Export Data</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
        </div>
        <div className="flex-1 rounded-xl border border-border bg-surface-inset min-h-[320px] flex items-center justify-center">
          <div className="flex flex-col items-center gap-sm text-muted-foreground">
            <Globe className="size-[32px]" />
            <p className="sp-caption">3D Globe Visualization</p>
            <p className="sp-micro text-muted-foreground">Interactive sales map</p>
          </div>
        </div>
      </div>
    )
  }

  if (content === "traffic-sources") {
    const trafficData = [{ name: "Online Store", value: 45 }, { name: "Marketplace", value: 25 }, { name: "Social Media", value: 18 }, { name: "Wholesale", value: 12 }]
    const trafficColors = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-5)"]
    const isMobile = breakpoint === "mobile"
    return renderCardSlot(
      "traffic-sources",
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className={cn("flex items-center gap-xl flex-1", isMobile ? "flex-col" : "flex-row")}>
          <div className="relative shrink-0">
            <ResponsiveContainer width={isMobile ? 180 : 210} height={isMobile ? 180 : 210} className="overflow-visible [&_svg]:overflow-visible">
              <PieChart>
                <Pie data={trafficData} innerRadius={isMobile ? 45 : 55} outerRadius={isMobile ? 80 : 95} dataKey="value" stroke="none" startAngle={90} endAngle={-270} paddingAngle={2} cornerRadius={8}>
                  {trafficData.map((_, i) => <Cell key={i} fill={trafficColors[i]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="sp-kpi-md text-foreground">100</span>
              <span className="sp-overline text-muted-foreground">Total</span>
            </div>
          </div>
          <div className={cn("flex flex-col", isMobile ? "w-full gap-sm" : "flex-1 gap-xs")}>
            {trafficData.map((ch, i) => (
              <div key={ch.name} className="flex items-center flex-wrap gap-x-sm gap-y-2xs rounded-lg px-sm py-2xs -mx-sm hover:bg-surface-raised transition-all">
                <div className="size-[10px] rounded-[3px] shrink-0" style={{ backgroundColor: trafficColors[i] }} />
                <span className="sp-body-medium flex-1 truncate text-left text-foreground">{ch.name}</span>
                <span className="sp-data font-semibold shrink-0 text-foreground">{ch.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (content === "revenue-forecast") {
    const forecastData = [
      { month: "Jul", actual: 102500, projected: null },
      { month: "Aug", actual: 98800, projected: null },
      { month: "Sep", actual: 108400, projected: 106000 },
      { month: "Oct", actual: 115800, projected: 112000 },
      { month: "Nov", actual: 124200, projected: 121000 },
      { month: "Dec", actual: 128430, projected: 130000 },
      { month: "Jan", actual: null, projected: 136000 },
      { month: "Feb", actual: null, projected: 143000 },
      { month: "Mar", actual: null, projected: 149500 },
    ]
    return renderCardSlot(
      "revenue-forecast",
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex flex-col gap-md">
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastData} margin={{ top: 8, right: 4, bottom: 0, left: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={10} tickLine={false} axisLine={false} fontFamily="Inter" fontWeight={500} dy={8} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`} width={42} />
                <Line type="monotone" dataKey="actual" stroke="var(--color-chart-1)" strokeWidth={2} dot={{ r: 3, fill: "var(--color-card)", stroke: "var(--color-chart-1)", strokeWidth: 2 }} connectNulls={false} />
                <Line type="monotone" dataKey="projected" stroke="var(--color-chart-2)" strokeWidth={2} strokeDasharray="6 4" dot={{ r: 3, fill: "var(--color-card)", stroke: "var(--color-chart-2)", strokeWidth: 2 }} connectNulls={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="px-md py-sm rounded-xl bg-surface-inset border border-border">
            <p className="sp-caption text-muted-foreground">
              <Sparkles className="size-[12px] inline -mt-0.5 mr-2xs text-primary" />
              Revenue trending <span className="text-foreground font-semibold">+14.2% YoY</span>. Projected to reach <span className="text-foreground font-semibold">$149.5k</span> by March 2027.
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (content === "conversion-funnel") {
    const funnelData = [
      { stage: "Store Visits", value: 42800, color: "chart-1" },
      { stage: "Product Views", value: 28400, color: "chart-2" },
      { stage: "Add to Cart", value: 8520, color: "chart-3" },
      { stage: "Checkout", value: 5112, color: "chart-5" },
      { stage: "Purchase", value: 3842, color: "chart-4" },
    ]
    const FunnelSeg = (props: Record<string, unknown>) => {
      const { x, y, width, height, fill } = props as { x: number; y: number; width: number; height: number; fill: string }
      if (!height || height <= 0) return null
      const gap = 4; const ay = y + gap / 2; const ah = Math.max(height - gap, 2)
      const r = Math.min(8, ah / 2, width / 2)
      return <rect x={x} y={ay} width={width} height={ah} rx={r} ry={r} fill={fill} />
    }
    return renderCardSlot(
      "conversion-funnel",
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex flex-col gap-md">
          <div className="h-[160px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChartType data={funnelData} margin={{ top: 14, right: 4, bottom: 0, left: 4 }} barSize={48} barCategoryGap="12%">
                <XAxis dataKey="stage" stroke="var(--color-muted-foreground)" fontSize={11} tickLine={false} axisLine={false} fontFamily="Inter" fontWeight={500} dy={8} interval={0} />
                <YAxis hide />
                <Bar dataKey="value" shape={<FunnelSeg />}>
                  <LabelList dataKey="value" position="top" offset={8} fontSize={11} fontWeight={600} fontFamily="Inter" fill="var(--color-foreground)" formatter={(v: number) => v.toLocaleString()} />
                  {funnelData.map((d, i) => <Cell key={i} fill={`var(--color-${d.color})`} />)}
                </Bar>
              </BarChartType>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-sm pt-sm">
            {funnelData.map((s, i) => {
              const drop = i > 0 ? `${((1 - s.value / funnelData[i - 1].value) * 100).toFixed(0)}%` : null
              return (
                <div key={s.stage} className="flex items-center gap-sm px-xs">
                  <div className="size-[24px] rounded-md flex items-center justify-center shrink-0 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundColor: `var(--color-${s.color})` }} />
                    <span className="sp-micro font-semibold relative" style={{ color: `var(--color-${s.color})` }}>{i + 1}</span>
                  </div>
                  <span className="sp-body-medium text-foreground truncate flex-1 min-w-0">{s.stage}</span>
                  <span className="sp-caption text-muted-foreground shrink-0">{s.value.toLocaleString()}</span>
                  {drop && <span className="sp-data font-semibold text-destructive shrink-0">{drop}</span>}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  if (content === "daily-orders") {
    const dailyData = [
      { day: "Mon", orders: 142, prevWeek: 128 }, { day: "Tue", orders: 158, prevWeek: 145 },
      { day: "Wed", orders: 172, prevWeek: 152 }, { day: "Thu", orders: 165, prevWeek: 168 },
      { day: "Fri", orders: 189, prevWeek: 175 }, { day: "Sat", orders: 124, prevWeek: 118 },
      { day: "Sun", orders: 98, prevWeek: 92 },
    ]
    const DailySeg = (props: Record<string, unknown>) => {
      const { x, y, width, height, fill } = props as { x: number; y: number; width: number; height: number; fill: string }
      if (!height || height <= 0) return null
      const gap = 4; const ay = y + gap / 2; const ah = Math.max(height - gap, 2)
      const r = Math.min(8, ah / 2, width / 2)
      return <rect x={x} y={ay} width={width} height={ah} rx={r} ry={r} fill={fill} />
    }
    const isMob = breakpoint === "mobile"
    return renderCardSlot(
      "daily-orders",
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className={isMob ? "h-[180px]" : "h-[220px]"}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChartType data={dailyData} margin={{ top: 24, right: 4, bottom: 0, left: 4 }} barGap={isMob ? 2 : 4} barCategoryGap={isMob ? "8%" : "12%"}>
              <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={isMob ? 10 : 12} tickLine={false} axisLine={false} fontFamily="Inter" fontWeight={500} dy={8} />
              <Bar dataKey="prevWeek" fill="var(--color-chart-2)" shape={<DailySeg />} barSize={isMob ? 18 : 28} />
              <Bar dataKey="orders" fill="var(--color-chart-1)" shape={<DailySeg />} barSize={isMob ? 18 : 28}>
                <LabelList dataKey="orders" position="top" offset={6} fontSize={isMob ? 8 : 10} fontWeight={600} fontFamily="Inter" fill="var(--color-foreground)" />
              </Bar>
            </BarChartType>
          </ResponsiveContainer>
        </div>
      </div>
    )
  }

  if (content === "geography") {
    interface SalesLocation { city: string; country: string; lat: number; lng: number; sales: number }
    const geoLocations: SalesLocation[] = [
      { city: "Tokyo", country: "JP", lat: 35.6762, lng: 139.6503, sales: 22100 },
      { city: "New York", country: "US", lat: 40.7128, lng: -74.006, sales: 18420 },
      { city: "London", country: "UK", lat: 51.5074, lng: -0.1278, sales: 15600 },
      { city: "Mumbai", country: "IN", lat: 19.076, lng: 72.8777, sales: 11400 },
      { city: "Dubai", country: "AE", lat: 25.2048, lng: 55.2708, sales: 8900 },
      { city: "Johannesburg", country: "ZA", lat: -26.2041, lng: 28.0473, sales: 7200 },
      { city: "São Paulo", country: "BR", lat: -23.5505, lng: -46.6333, sales: 6500 },
      { city: "Lagos", country: "NG", lat: 6.5244, lng: 3.3792, sales: 4800 },
    ]
    const geoTotal = geoLocations.reduce((s, l) => s + l.sales, 0)
    const sorted = [...geoLocations].sort((a, b) => b.sales - a.sales)
    const cols = breakpoint === "mobile" ? 2 : 4
    return renderCardSlot(
      "geography",
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex flex-col">
          <div className="text-center py-lg text-muted-foreground sp-caption">Map placeholder — 8 top regions</div>
          <div className="mt-auto pt-sm" style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
            {sorted.map((loc, i) => {
              const pct = ((loc.sales / geoTotal) * 100).toFixed(0)
              const isLastCol = (i + 1) % cols === 0
              const lastRowStart = Math.floor((sorted.length - 1) / cols) * cols
              const isLastRow = i >= lastRowStart
              return (
                <div key={loc.city} className={cn("border-border py-sm", !isLastCol && "border-r", !isLastRow && "border-b", breakpoint === "mobile" ? "px-xs" : "px-md")}>
                  <div className={cn("flex items-center gap-sm text-left rounded-xl w-full hover:bg-surface-raised transition-colors", breakpoint === "mobile" ? "px-2xs py-2xs" : "px-sm py-xs")}>
                    <span className="text-lg font-medium shrink-0">{loc.country}</span>
                    <div className="flex flex-col gap-4xs min-w-0 flex-1">
                      <span className={cn("text-foreground font-medium truncate", breakpoint === "mobile" ? "sp-caption" : "sp-body-medium")}>{pct}%</span>
                      <span className={cn("text-muted-foreground", breakpoint === "mobile" ? "sp-overline" : "sp-caption")}>${(loc.sales / 1000).toFixed(1)}k</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  /* ═══ TABLE CARD SLOTS ═══ */

  if (content === "orders-table") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        {/* Slot: gap-md, fill width */}
        <div className="flex flex-col gap-md w-full">
          {/* Header: Icon + Label + Menu Button */}
          <div className="flex items-center gap-sm">
            {/* Left: Thumbnail + Label */}
            <div className="flex items-center gap-sm flex-1 min-w-0">
              <Thumbnail type="icon" size="sm" color="default" icon={<ShoppingCart className="size-[14px]" />} />
              <span className="sp-label text-muted-foreground truncate flex-1">Orders</span>
            </div>
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground" aria-label="More options"><MoreHorizontal className="size-[14px]" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Download className="size-[14px]" /> Export Data</DropdownMenuItem><DropdownMenuItem><Copy className="size-[14px]" /> Copy Data</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          </div>
          {/* Content */}
          <div className="flex flex-col">
            <div className="flex items-center gap-sm p-md border-b border-border -mx-md">
              <SearchBox placeholder="Search orders..." className="flex-1" />
              <Select defaultValue="all"><SelectTrigger className="w-[150px]"><SelectValue placeholder="Payment" /></SelectTrigger><SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="card">Card</SelectItem><SelectItem value="paypal">PayPal</SelectItem></SelectContent></Select>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead className="w-[40px]"><Checkbox /></TableHead><TableHead>Order ID</TableHead><TableHead>Customer</TableHead><TableHead>Status</TableHead><TableHead>Total</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
              <TableBody>
                <TableRow><TableCell><Checkbox /></TableCell><TableCell className="sp-body-medium text-foreground">#ORD-1001</TableCell><TableCell>John Smith</TableCell><TableCell><Badge variant="warning" level="secondary" size="sm">Pending</Badge></TableCell><TableCell>$1,299.99</TableCell><TableCell className="sp-caption text-muted-foreground">Mar 15</TableCell></TableRow>
                <TableRow><TableCell><Checkbox /></TableCell><TableCell className="sp-body-medium text-foreground">#ORD-1002</TableCell><TableCell>Sarah Johnson</TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Delivered</Badge></TableCell><TableCell>$89.50</TableCell><TableCell className="sp-caption text-muted-foreground">Mar 14</TableCell></TableRow>
                <TableRow><TableCell><Checkbox /></TableCell><TableCell className="sp-body-medium text-foreground">#ORD-1003</TableCell><TableCell>Mike Chen</TableCell><TableCell><Badge variant="emphasis" level="secondary" size="sm">Processing</Badge></TableCell><TableCell>$245.00</TableCell><TableCell className="sp-caption text-muted-foreground">Mar 13</TableCell></TableRow>
              </TableBody>
            </Table>
            <div className="flex items-center p-md border-t border-border -mx-md gap-md">
              <div className="flex-1"><span className="sp-caption text-muted-foreground">Showing 1–3 of 87</span></div>
              <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#" /></PaginationItem><PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem><PaginationItem><PaginationNext href="#" /></PaginationItem></PaginationContent></Pagination>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (content === "products-table") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        {/* Slot: gap-md, fill width */}
        <div className="flex flex-col gap-md w-full">
          {/* Header: Icon + Label + Menu Button */}
          <div className="flex items-center gap-sm">
            {/* Left: Thumbnail + Label */}
            <div className="flex items-center gap-sm flex-1 min-w-0">
              <Thumbnail type="icon" size="sm" color="default" icon={<Package className="size-[14px]" />} />
              <span className="sp-label text-muted-foreground truncate flex-1">Products</span>
            </div>
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground" aria-label="More options"><MoreHorizontal className="size-[14px]" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Download className="size-[14px]" /> Export Data</DropdownMenuItem><DropdownMenuItem><Copy className="size-[14px]" /> Copy Data</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          </div>
          {/* Content */}
          <div className="flex flex-col">
            <div className="flex items-center gap-sm p-md border-b border-border -mx-md">
              <SearchBox placeholder="Search products..." className="flex-1" />
              <Select defaultValue="all"><SelectTrigger className="w-[150px]"><SelectValue placeholder="Category" /></SelectTrigger><SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="electronics">Electronics</SelectItem><SelectItem value="fashion">Fashion</SelectItem></SelectContent></Select>
            </div>
            <Table>
              <TableHeader><TableRow><TableHead className="w-[40px]"><Checkbox /></TableHead><TableHead>Product</TableHead><TableHead>Category</TableHead><TableHead>Price</TableHead><TableHead>Status</TableHead><TableHead>Stock</TableHead></TableRow></TableHeader>
              <TableBody>
                <TableRow><TableCell><Checkbox /></TableCell><TableCell className="sp-body-medium text-foreground">Apple AirPods Pro</TableCell><TableCell><Badge variant="default" level="secondary" size="sm">Electronics</Badge></TableCell><TableCell>$249.99</TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Active</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">234</TableCell></TableRow>
                <TableRow><TableCell><Checkbox /></TableCell><TableCell className="sp-body-medium text-foreground">Rolex Datejust</TableCell><TableCell><Badge variant="default" level="secondary" size="sm">Fashion</Badge></TableCell><TableCell>$4,999.99</TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Active</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">567</TableCell></TableRow>
                <TableRow><TableCell><Checkbox /></TableCell><TableCell className="sp-body-medium text-foreground">Nike Air Jordan 1</TableCell><TableCell><Badge variant="default" level="secondary" size="sm">Sports</Badge></TableCell><TableCell>$179.99</TableCell><TableCell><Badge variant="warning" level="secondary" size="sm">Draft</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">892</TableCell></TableRow>
              </TableBody>
            </Table>
            <div className="flex items-center p-md border-t border-border -mx-md gap-md">
              <div className="flex-1"><span className="sp-caption text-muted-foreground">Showing 1–3 of 48</span></div>
              <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#" /></PaginationItem><PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem><PaginationItem><PaginationNext href="#" /></PaginationItem></PaginationContent></Pagination>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (content === "invoices-table") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        {/* Slot: gap-md, fill width */}
        <div className="flex flex-col gap-md w-full">
          {/* Header: Icon + Label + Menu Button */}
          <div className="flex items-center gap-sm">
            {/* Left: Thumbnail + Label */}
            <div className="flex items-center gap-sm flex-1 min-w-0">
              <Thumbnail type="icon" size="sm" color="default" icon={<FileText className="size-[14px]" />} />
              <span className="sp-label text-muted-foreground truncate flex-1">Invoices</span>
            </div>
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-foreground" aria-label="More options"><MoreHorizontal className="size-[14px]" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end"><DropdownMenuItem><Download className="size-[14px]" /> Export Data</DropdownMenuItem><DropdownMenuItem><Copy className="size-[14px]" /> Copy Data</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          </div>
          {/* Content */}
          <div className="flex flex-col">
            <div className="flex items-center gap-sm p-md border-b border-border -mx-md">
              <SearchBox placeholder="Search invoices..." className="flex-1" />
            </div>
            <Table>
              <TableHeader><TableRow><TableHead className="w-[40px]"><Checkbox /></TableHead><TableHead>Invoice</TableHead><TableHead>Customer</TableHead><TableHead>Status</TableHead><TableHead>Total</TableHead><TableHead>Due Date</TableHead></TableRow></TableHeader>
              <TableBody>
                <TableRow><TableCell><Checkbox /></TableCell><TableCell className="sp-body-medium text-foreground">INV-001</TableCell><TableCell>Jane Doe</TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Paid</Badge></TableCell><TableCell>$525.00</TableCell><TableCell className="sp-caption text-muted-foreground">Mar 28</TableCell></TableRow>
                <TableRow><TableCell><Checkbox /></TableCell><TableCell className="sp-body-medium text-foreground">INV-002</TableCell><TableCell>Bob Smith</TableCell><TableCell><Badge variant="warning" level="secondary" size="sm">Pending</Badge></TableCell><TableCell>$787.50</TableCell><TableCell className="sp-caption text-muted-foreground">Mar 27</TableCell></TableRow>
                <TableRow><TableCell><Checkbox /></TableCell><TableCell className="sp-body-medium text-foreground">INV-003</TableCell><TableCell>Carol White</TableCell><TableCell><Badge variant="destructive" level="secondary" size="sm">Overdue</Badge></TableCell><TableCell>$314.00</TableCell><TableCell className="sp-caption text-muted-foreground">Mar 15</TableCell></TableRow>
              </TableBody>
            </Table>
            <div className="flex items-center p-md border-t border-border -mx-md gap-md">
              <div className="flex-1"><span className="sp-caption text-muted-foreground">Showing 1–3 of 16</span></div>
              <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#" /></PaginationItem><PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem><PaginationItem><PaginationNext href="#" /></PaginationItem></PaginationContent></Pagination>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (content === "users-table") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex items-center gap-sm p-md border-b border-border">
          <SearchBox placeholder="Search users..." className="flex-1" />
          <Select defaultValue="all"><SelectTrigger className="w-[150px]"><SelectValue placeholder="Role" /></SelectTrigger><SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="admin">Admin</SelectItem><SelectItem value="editor">Editor</SelectItem><SelectItem value="viewer">Viewer</SelectItem></SelectContent></Select>
        </div>
        <Table>
          <TableHeader><TableRow><TableHead className="w-[40px]"><Checkbox /></TableHead><TableHead>User</TableHead><TableHead>Role</TableHead><TableHead>Status</TableHead><TableHead>Last Active</TableHead></TableRow></TableHeader>
          <TableBody>
            <TableRow><TableCell><Checkbox /></TableCell><TableCell><div className="flex items-center gap-sm"><Avatar className="size-[32px]"><AvatarImage src="https://i.pravatar.cc/80?img=1" /><AvatarFallback>LN</AvatarFallback></Avatar><div><p className="sp-body-medium text-foreground">Linh Nguyen</p><p className="sp-caption text-muted-foreground">linh@company.com</p></div></div></TableCell><TableCell><Badge variant="default" level="secondary" size="sm">Admin</Badge></TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Active</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">Just now</TableCell></TableRow>
            <TableRow><TableCell><Checkbox /></TableCell><TableCell><div className="flex items-center gap-sm"><Avatar className="size-[32px]"><AvatarImage src="https://i.pravatar.cc/80?img=3" /><AvatarFallback>TT</AvatarFallback></Avatar><div><p className="sp-body-medium text-foreground">Tùng Trần</p><p className="sp-caption text-muted-foreground">tung@company.com</p></div></div></TableCell><TableCell><Badge variant="default" level="secondary" size="sm">Editor</Badge></TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Active</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">2h ago</TableCell></TableRow>
            <TableRow><TableCell><Checkbox /></TableCell><TableCell><div className="flex items-center gap-sm"><Avatar className="size-[32px]"><AvatarImage src="https://i.pravatar.cc/80?img=5" /><AvatarFallback>HP</AvatarFallback></Avatar><div><p className="sp-body-medium text-foreground">Hà Phạm</p><p className="sp-caption text-muted-foreground">ha@company.com</p></div></div></TableCell><TableCell><Badge variant="default" level="secondary" size="sm">Viewer</Badge></TableCell><TableCell><Badge variant="default" level="secondary" size="sm">Inactive</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">3d ago</TableCell></TableRow>
          </TableBody>
        </Table>
        <div className="flex items-center p-md border-t border-border gap-md">
          <div className="flex-1"><span className="sp-caption text-muted-foreground">Showing 1–3 of 24</span></div>
          <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#" /></PaginationItem><PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem><PaginationItem><PaginationNext href="#" /></PaginationItem></PaginationContent></Pagination>
        </div>
      </div>
    )
  }

  if (content === "reports-table") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex items-center gap-sm p-md border-b border-border">
          <SearchBox placeholder="Search reports..." className="flex-1" />
          <Select defaultValue="all"><SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger><SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="completed">Completed</SelectItem><SelectItem value="processing">Processing</SelectItem></SelectContent></Select>
        </div>
        <Table>
          <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead>Date</TableHead><TableHead>Format</TableHead><TableHead>Size</TableHead></TableRow></TableHeader>
          <TableBody>
            <TableRow><TableCell className="sp-body-medium text-foreground">Monthly Revenue Summary</TableCell><TableCell className="sp-caption text-muted-foreground">Revenue</TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Completed</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">Feb 28</TableCell><TableCell><Badge variant="outline" size="sm">PDF</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">2.4 MB</TableCell></TableRow>
            <TableRow><TableCell className="sp-body-medium text-foreground">Customer Growth Analysis</TableCell><TableCell className="sp-caption text-muted-foreground">Customers</TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Completed</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">Feb 27</TableCell><TableCell><Badge variant="outline" size="sm">CSV</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">1.8 MB</TableCell></TableRow>
            <TableRow><TableCell className="sp-body-medium text-foreground">Product Performance Q4</TableCell><TableCell className="sp-caption text-muted-foreground">Products</TableCell><TableCell><Badge variant="warning" level="secondary" size="sm">Processing</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">Feb 25</TableCell><TableCell><Badge variant="outline" size="sm">PDF</Badge></TableCell><TableCell className="sp-caption text-muted-foreground">3.1 MB</TableCell></TableRow>
          </TableBody>
        </Table>
        <div className="flex items-center p-md border-t border-border gap-md">
          <div className="flex-1"><span className="sp-caption text-muted-foreground">Showing 1–3 of 16</span></div>
          <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#" /></PaginationItem><PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem><PaginationItem><PaginationNext href="#" /></PaginationItem></PaginationContent></Pagination>
        </div>
      </div>
    )
  }

  if (content === "billing-history") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <Table>
          <TableHeader><TableRow><TableHead>Invoice</TableHead><TableHead>Date</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
          <TableBody>
            <TableRow><TableCell className="sp-body-medium text-foreground">INV-2026-002</TableCell><TableCell className="sp-caption text-muted-foreground">Feb 1, 2026</TableCell><TableCell>$99.00</TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Paid</Badge></TableCell></TableRow>
            <TableRow><TableCell className="sp-body-medium text-foreground">INV-2026-001</TableCell><TableCell className="sp-caption text-muted-foreground">Jan 1, 2026</TableCell><TableCell>$99.00</TableCell><TableCell><Badge variant="success" level="secondary" size="sm">Paid</Badge></TableCell></TableRow>
            <TableRow><TableCell className="sp-body-medium text-foreground">INV-2025-012</TableCell><TableCell className="sp-caption text-muted-foreground">Dec 1, 2025</TableCell><TableCell>$99.00</TableCell><TableCell><Badge variant="warning" level="secondary" size="sm">Pending</Badge></TableCell></TableRow>
          </TableBody>
        </Table>
        <div className="p-md border-t border-border">
          <p className="sp-caption text-muted-foreground">Need help with billing? Contact support at billing@shoppulse.io</p>
        </div>
      </div>
    )
  }

  /* ═══ SETTINGS CARD SLOTS ═══ */

  if (content === "profile-settings") {
    const { name: pName = "Linh Nguyen", email: pEmail = "linh@shoppulse.io", avatarUrl: pAvatar = "https://i.pravatar.cc/200?img=47", avatarFallback: pFallback = "LN", saving: pSaving, onNameChange, onEmailChange, onSave, onUploadAvatar } = props as SlotProfileSettingsProps & { parent: "card" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex items-center gap-sm mb-lg"><div className="flex-1"><h3 className="sp-h4 text-foreground">Profile</h3><p className="sp-caption text-muted-foreground mt-3xs">Manage your personal information</p></div></div>
        <div className="flex flex-col gap-lg">
          <div className="flex items-center gap-lg">
            <div className="relative group">
              <Avatar className="size-[64px]"><AvatarImage src={pAvatar} alt={pName} /><AvatarFallback className="bg-primary text-primary-foreground sp-body-lg font-semibold">{pFallback}</AvatarFallback></Avatar>
              {onUploadAvatar && <Button variant="ghost" size="icon" onClick={onUploadAvatar} className="absolute inset-0 size-auto rounded-full bg-backdrop flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-backdrop" aria-label="Upload avatar"><Camera className="size-[18px] text-white" /></Button>}
            </div>
            <div>
              <p className="sp-body-semibold text-foreground">{pName}</p>
              <p className="sp-caption text-muted-foreground">{pEmail}</p>
              {onUploadAvatar && <Button variant="ghost" size="xs" className="mt-xs text-muted-foreground h-auto p-0 hover:text-foreground" onClick={onUploadAvatar}>Change photo</Button>}
            </div>
          </div>
          <Separator />
          <div className="grid gap-lg sm:grid-cols-2">
            <div className="flex flex-col gap-2xs"><Label className="sp-label">Full Name</Label><Input value={pName} onChange={onNameChange ? (e) => onNameChange(e.target.value) : undefined} disabled={pSaving} /></div>
            <div className="flex flex-col gap-2xs"><Label className="sp-label">Email Address</Label><Input type="email" value={pEmail} onChange={onEmailChange ? (e) => onEmailChange(e.target.value) : undefined} disabled={pSaving} /></div>
          </div>
          {onSave && <div className="flex justify-end"><Button onClick={onSave} disabled={pSaving || !pName?.trim() || !pEmail?.trim()}>{pSaving ? <><Loader2 className="size-[14px] mr-xs animate-spin" /> Saving...</> : <><Save className="size-[14px] mr-xs" /> Save Profile</>}</Button></div>}
        </div>
      </div>
    )
  }

  if (content === "password-security") {
    const { currentPassword: cp = "", newPassword: np = "", confirmPassword: cfp = "", showCurrentPw = false, showNewPw = false, saving: pwSaving, twoFactorEnabled = true, onCurrentPasswordChange, onNewPasswordChange, onConfirmPasswordChange, onToggleShowCurrentPw, onToggleShowNewPw, onChangePassword, onToggle2FA } = props as SlotPasswordSecurityProps & { parent: "card" }
    const mismatch = cfp.length > 0 && np !== cfp
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex items-center gap-sm mb-lg"><Thumbnail type="icon" color="primary" icon={<Key className="size-[18px]" />} /><div><h3 className="sp-h4 text-foreground">Password & Security</h3><p className="sp-caption text-muted-foreground mt-3xs">Manage your password and security settings</p></div></div>
        <div className="flex flex-col gap-lg">
          <div className="flex flex-col gap-2xs"><Label className="sp-label">Current Password</Label><div className="relative"><Input type={showCurrentPw ? "text" : "password"} value={cp} onChange={onCurrentPasswordChange ? (e) => onCurrentPasswordChange(e.target.value) : undefined} placeholder="Enter current password" disabled={pwSaving} />{onToggleShowCurrentPw && <Button variant="ghost" size="icon-xs" type="button" onClick={onToggleShowCurrentPw} className="absolute right-xs top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">{showCurrentPw ? <EyeOff className="size-[14px]" /> : <Eye className="size-[14px]" />}</Button>}</div></div>
          <div className="grid gap-lg sm:grid-cols-2">
            <div className="flex flex-col gap-2xs"><Label className="sp-label">New Password</Label><div className="relative"><Input type={showNewPw ? "text" : "password"} value={np} onChange={onNewPasswordChange ? (e) => onNewPasswordChange(e.target.value) : undefined} placeholder="Enter new password" disabled={pwSaving} />{onToggleShowNewPw && <Button variant="ghost" size="icon-xs" type="button" onClick={onToggleShowNewPw} className="absolute right-xs top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">{showNewPw ? <EyeOff className="size-[14px]" /> : <Eye className="size-[14px]" />}</Button>}</div>{np && np.length < 8 && <p className="sp-caption text-destructive">Must be at least 8 characters</p>}</div>
            <div className="flex flex-col gap-2xs"><Label className="sp-label">Confirm New Password</Label><div className="relative"><Input type="password" value={cfp} onChange={onConfirmPasswordChange ? (e) => onConfirmPasswordChange(e.target.value) : undefined} placeholder="Confirm new password" disabled={pwSaving} aria-invalid={mismatch || undefined} /></div>{mismatch && <p className="sp-caption text-destructive">Passwords do not match</p>}</div>
          </div>
          {onChangePassword && <div className="flex justify-end"><Button onClick={onChangePassword} disabled={pwSaving || !cp || np.length < 8 || np !== cfp}>{pwSaving ? <><Loader2 className="size-[14px] mr-xs animate-spin" /> Updating...</> : <><Key className="size-[14px] mr-xs" /> Update Password</>}</Button></div>}
          <Separator />
          <div className="flex items-center gap-sm"><div className="flex-1 flex items-center gap-sm"><Thumbnail type="icon" color="success" icon={<Shield className="size-[18px]" />} /><div><p className="sp-body-semibold text-foreground">Two-Factor Authentication</p><p className="sp-caption text-muted-foreground mt-2xs">Add an extra layer of security</p></div></div><Switch checked={twoFactorEnabled} onCheckedChange={onToggle2FA} /></div>
          {twoFactorEnabled && <div className="flex items-center gap-sm px-lg py-sm rounded-xl bg-success-subtle border border-success-border text-success-subtle-foreground"><Shield className="size-[14px] shrink-0" /><p className="sp-caption">2FA is active via authenticator app. Last verified 2 days ago.</p></div>}
        </div>
      </div>
    )
  }

  if (content === "active-sessions") {
    const { sessions: ss = [{ id: "s1", device: "MacBook Pro", browser: "Chrome 122", location: "Ho Chi Minh City, VN", lastActive: "Active now", icon: Laptop, current: true }, { id: "s2", device: "iPhone 15 Pro", browser: "Safari 18", location: "Ho Chi Minh City, VN", lastActive: "2h ago", icon: Smartphone, current: false }, { id: "s3", device: "Windows Desktop", browser: "Firefox 124", location: "Hanoi, VN", lastActive: "3 days ago", icon: Globe, current: false }], onRevokeSession, onRevokeAll } = props as SlotActiveSessionsProps & { parent: "card" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <div className="flex items-center gap-sm mb-lg"><div className="flex-1 flex items-center gap-sm"><Thumbnail type="icon" color="primary" icon={<Clock className="size-[18px]" />} /><div><h3 className="sp-h4 text-foreground">Active Sessions</h3><p className="sp-caption text-muted-foreground mt-3xs">{ss.length} devices logged in</p></div></div>{onRevokeAll && <Button variant="outline" size="sm" className="text-destructive hover:text-destructive" onClick={onRevokeAll}><LogOut className="size-[14px] mr-xs" /> Revoke All</Button>}</div>
        <div className="flex flex-col">
          {ss.map((session, i) => (
            <div key={session.id}>
              <div className="flex items-center gap-sm py-md"><div className="flex-1 flex items-center gap-sm"><Thumbnail type="icon" icon={<session.icon className="size-[18px] text-muted-foreground" />} /><div><div className="flex items-center gap-xs"><p className="sp-body-semibold text-foreground">{session.device}</p>{session.current && <span className="inline-flex items-center gap-xs px-sm py-3xs rounded-full bg-success-subtle text-success-subtle-foreground border border-success-border sp-caption font-medium"><span className="size-[5px] rounded-full bg-success" />This device</span>}</div><p className="sp-caption text-muted-foreground mt-2xs">{session.browser} · {session.location} · {session.lastActive}</p></div></div>{!session.current && onRevokeSession && <Button variant="ghost" size="xs" className="text-destructive hover:text-destructive hover:bg-destructive-subtle" onClick={() => onRevokeSession(session.id)}><LogOut className="size-[13px]" /></Button>}</div>
              {i < ss.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (content === "company") {
    const { companyName: cn2 = "ShopPulse Inc.", companyUrl: cu = "https://shoppulse.io", saving: cSaving, onCompanyNameChange, onCompanyUrlChange, onSave: onSaveCompany } = props as SlotCompanyProps & { parent: "card" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <h3 className="sp-h4 text-foreground">Company</h3>
        <p className="sp-caption text-muted-foreground mt-3xs mb-lg">Update your organization details</p>
        <div className="flex flex-col gap-lg">
          <div className="grid gap-lg sm:grid-cols-2">
            <div className="flex flex-col gap-2xs"><Label className="sp-label">Company Name</Label><Input value={cn2} onChange={onCompanyNameChange ? (e) => onCompanyNameChange(e.target.value) : undefined} disabled={cSaving} /></div>
            <div className="flex flex-col gap-2xs"><Label className="sp-label">Website</Label><Input type="url" value={cu} onChange={onCompanyUrlChange ? (e) => onCompanyUrlChange(e.target.value) : undefined} disabled={cSaving} /></div>
          </div>
          {onSaveCompany && <div className="flex justify-end"><Button onClick={onSaveCompany} disabled={cSaving || !cn2?.trim()}>{cSaving ? <><Loader2 className="size-[14px] mr-xs animate-spin" /> Saving...</> : <><Save className="size-[14px] mr-xs" /> Save Company</>}</Button></div>}
        </div>
      </div>
    )
  }

  if (content === "appearance") {
    const { theme: th = "dark", language: lang = "en", timezone: tz = "utc-8", onThemeChange, onLanguageChange, onTimezoneChange } = props as SlotAppearanceProps & { parent: "card" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col", className)}>
        <h3 className="sp-h4 text-foreground">Appearance</h3>
        <p className="sp-caption text-muted-foreground mt-3xs mb-lg">Customize the look and feel</p>
        <div className="flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <Label className="sp-label">Theme</Label>
            <RadioGroup value={th} onValueChange={onThemeChange} className="grid grid-cols-1 sm:grid-cols-3 gap-md">
              {([{ value: "light", label: "Light", Icon: Sun }, { value: "dark", label: "Dark", Icon: Moon }, { value: "system", label: "System", Icon: MonitorIcon }] as const).map(opt => (
                <Label key={opt.value} htmlFor={`theme-${opt.value}`} className="flex flex-col items-center gap-sm rounded-xl border border-border p-lg cursor-pointer hover:bg-accent has-[button[data-state=checked]]:border-primary transition-colors">
                  <opt.Icon className="size-[20px] text-muted-foreground" />
                  <RadioGroupItem value={opt.value} id={`theme-${opt.value}`} className="sr-only" />
                  <span className="sp-body-medium">{opt.label}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>
          <Separator />
          <div className="grid gap-lg sm:grid-cols-2">
            <div className="flex flex-col gap-2xs"><Label className="sp-label">Language</Label><Select value={lang} onValueChange={onLanguageChange}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="es">Spanish</SelectItem><SelectItem value="fr">French</SelectItem><SelectItem value="vi">Vietnamese</SelectItem></SelectContent></Select></div>
            <div className="flex flex-col gap-2xs"><Label className="sp-label">Timezone</Label><Select value={tz} onValueChange={onTimezoneChange}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="utc-8">Pacific Time (UTC-8)</SelectItem><SelectItem value="utc-5">Eastern Time (UTC-5)</SelectItem><SelectItem value="utc+0">UTC</SelectItem><SelectItem value="utc+7">Indochina Time (UTC+7)</SelectItem></SelectContent></Select></div>
          </div>
        </div>
      </div>
    )
  }

  /* ═══ SHEET SLOTS ═══ */

  if (content === "order-detail") {
    const { orderId, customer, email, avatarUrl, amount, status, statusVariant = "success", time, paymentMethod, shippingAddress, items: orderItems, subtotal, tax, total: orderTotal, createdAt, updatedAt, customerId } = props as SlotOrderDetailProps & { parent: "sheet" }
    // Default demo items when no items prop provided
    const _items = orderItems || [
      { productName: "Apple AirPods Pro", quantity: 1, unitPrice: 249, total: 249 },
      { productName: "Protective Case", quantity: 2, unitPrice: 17.5, total: 35 },
    ]
    const _subtotal = subtotal ?? _items.reduce((s, i) => s + i.total, 0)
    const _tax = tax ?? Math.round(_subtotal * 0.1)
    const _total = orderTotal ?? _subtotal + _tax
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        {/* Status + Payment */}
        <div className="flex items-center gap-sm">
          <Badge variant={statusVariant} level="secondary" size="sm">{status}</Badge>
          {paymentMethod && <Badge variant="outline" className="sp-caption capitalize">{paymentMethod}</Badge>}
          {time && <span className="sp-caption text-muted-foreground">{time}</span>}
        </div>
        {/* Customer info */}
        <div className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
          <p className="sp-label text-muted-foreground mb-sm">Customer</p>
          <p className="sp-body-semibold text-foreground">{customer}</p>
          {email && <p className="sp-caption text-muted-foreground">{email}</p>}
          {shippingAddress && <p className="sp-caption text-muted-foreground mt-xs">{shippingAddress}</p>}
        </div>
        {/* Items */}
        <div>
          <p className="sp-label text-muted-foreground mb-sm">Items ({_items.length})</p>
          <div className="flex flex-col gap-xs">
            {_items.map((item, idx) => (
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
            <span className="sp-body text-foreground">${_subtotal.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-sm mb-xs">
            <span className="sp-body text-muted-foreground flex-1">Tax</span>
            <span className="sp-body text-foreground">${_tax.toLocaleString()}</span>
          </div>
          <div className="border-t border-border pt-xs mt-xs flex items-center gap-sm">
            <span className="sp-body-semibold text-foreground flex-1">Total</span>
            <span className="sp-body-semibold text-foreground">${_total.toLocaleString()}</span>
          </div>
        </div>
        {/* Metadata grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
          {[
            { label: "Order Date", value: createdAt || "Mar 15, 2026" },
            { label: "Last Updated", value: updatedAt || "Mar 15, 2026" },
            { label: "Payment", value: paymentMethod || "Credit Card" },
            { label: "Customer ID", value: customerId || "CUS-001" },
          ].map((meta) => (
            <div key={meta.label} className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
              <p className="sp-caption text-muted-foreground">{meta.label}</p>
              <p className="sp-body-semibold text-foreground mt-2xs">{meta.value}</p>
            </div>
          ))}
        </div>
        {/* Actions */}
        <div className="flex gap-sm">
          <Button className="flex-1"><Pencil className="size-[13px] mr-xs" /> Edit Order</Button>
          <Button variant="outline" className="flex-1"><Eye className="size-[13px] mr-xs" /> Full Page</Button>
        </div>
        <Button variant="outline" className="w-full text-destructive border-destructive-border hover:bg-destructive-subtle">
          <XCircle className="size-[13px] mr-xs" /> Cancel Order
        </Button>
      </div>
    )
  }

  if (content === "edit-order") {
    const { orderId, customer, status = "Processing", address = "" } = props as SlotEditOrderProps & { parent: "sheet" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="rounded-xl bg-surface-raised p-md">
          <p className="sp-body-semibold text-foreground">{customer}</p>
          <p className="sp-caption text-muted-foreground">{orderId}</p>
        </div>
        <div className="flex flex-col gap-3xs">
          <Label>Status</Label>
          <Select defaultValue={status.toLowerCase()}>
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
        <div className="flex flex-col gap-3xs">
          <Label>Shipping Address</Label>
          <Textarea placeholder="Enter shipping address..." defaultValue={address} />
        </div>
        <Button className="w-full mt-md">Save Changes</Button>
      </div>
    )
  }

  if (content === "metric-detail") {
    const { label, value, change, up = true, description } = props as SlotMetricDetailProps & { parent: "sheet" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="flex flex-col gap-xs">
          <span className="sp-kpi-lg text-foreground">{value}</span>
          <span className={cn("sp-body-semibold flex items-center gap-xs", up ? "text-success" : "text-destructive")}>
            {up ? <ArrowUpRight className="size-[14px]" /> : <ArrowDownRight className="size-[14px]" />}
            {change}
          </span>
        </div>
        {description && <p className="sp-body text-muted-foreground">{description}</p>}
        <Separator />
        <Button variant="outline" className="w-full"><Download className="size-[14px] mr-xs" /> Export Data</Button>
      </div>
    )
  }

  /* ═══ DIALOG SLOTS ═══ */

  if (content === "cancel-order") {
    const { orderId, customer, onCancel, onKeep } = props as SlotCancelOrderProps & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div>
          <h3 className="sp-h4 text-foreground">Cancel order?</h3>
          <p className="sp-body text-muted-foreground mt-xs">This will cancel order <span className="font-medium text-foreground">{orderId}</span> for {customer}. This action cannot be undone.</p>
        </div>
        <div className="flex justify-end gap-sm">
          <Button variant="outline" onClick={onKeep}>Keep Order</Button>
          <Button variant="destructive" onClick={onCancel}><XCircle className="size-[14px] mr-xs" /> Cancel Order</Button>
        </div>
      </div>
    )
  }

  if (content === "delete-user") {
    const { userName, userCount = 1, onDelete, onCancel } = props as SlotDeleteUserProps & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div>
          <h3 className="sp-h4 text-foreground">Delete {userCount > 1 ? `${userCount} users` : "user"}?</h3>
          <p className="sp-body text-muted-foreground mt-xs">
            {userCount > 1
              ? `This will permanently remove ${userCount} users and all their data.`
              : <>This will permanently remove <span className="font-medium text-foreground">{userName}</span> and all their data.</>}
          </p>
        </div>
        <div className="flex justify-end gap-sm">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button variant="destructive" onClick={onDelete}><Trash2 className="size-[14px] mr-xs" /> Delete</Button>
        </div>
      </div>
    )
  }

  if (content.startsWith("discard-")) {
    const { onDiscard, onKeep } = props as SlotDiscardChangesProps & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div>
          <h3 className="sp-h4 text-foreground">Discard unsaved changes?</h3>
          <p className="sp-body text-muted-foreground mt-xs">You have unsaved changes that will be lost if you leave this page.</p>
        </div>
        <div className="flex justify-end gap-sm">
          <Button variant="outline" onClick={onKeep}>Keep Editing</Button>
          <Button variant="destructive" onClick={onDiscard}>Discard</Button>
        </div>
      </div>
    )
  }

  /* ═══ SHEET: REPORT DETAIL ═══ */

  if (content === "report-detail") {
    const { reportName, reportId, date, createdBy, format, size, status, statusLabel } = props as SlotReportDetailProps & { parent: "sheet" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <Badge variant={status === "completed" ? "success" : status === "processing" ? "warning" : "default"} level="secondary" size="sm">{statusLabel}</Badge>
        <div className="grid grid-cols-2 gap-md">
          {[
            { label: "Created", value: date },
            { label: "Created by", value: createdBy },
            { label: "Format", value: format },
            { label: "Size", value: size },
          ].map((meta) => (
            <div key={meta.label} className="rounded-xl bg-surface-raised p-lg">
              <p className="sp-caption text-muted-foreground">{meta.label}</p>
              <p className="sp-body-semibold text-foreground mt-2xs">{meta.value}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-border bg-surface-inset h-[200px] flex items-center justify-center">
          <div className="flex flex-col items-center gap-sm text-muted-foreground">
            <FileText className="size-[32px]" />
            <p className="sp-caption">Report preview</p>
          </div>
        </div>
        {status === "completed" && (
          <div className="flex flex-col gap-sm">
            <p className="sp-label text-muted-foreground">Export as</p>
            <div className="flex gap-sm">
              {(["PDF", "CSV", "Excel"] as const).map((fmt) => (
                <Button key={fmt} variant={fmt === format ? "default" : "outline"} size="sm" className="flex-1">
                  <Download className="size-[13px] mr-xs" />{fmt}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  /* ═══ DIALOG: GENERATE REPORT ═══ */

  if (content === "generate-report") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="flex flex-col gap-2xs">
          <Label className="sp-label">Report Type</Label>
          <Select defaultValue="revenue"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="revenue">Revenue</SelectItem><SelectItem value="customers">Customers</SelectItem><SelectItem value="products">Products</SelectItem><SelectItem value="channels">Channels</SelectItem></SelectContent></Select>
        </div>
        <div className="flex flex-col gap-2xs">
          <Label className="sp-label">Date Range</Label>
          <Select defaultValue="30d"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="7d">Last 7 days</SelectItem><SelectItem value="14d">Last 14 days</SelectItem><SelectItem value="30d">Last 30 days</SelectItem><SelectItem value="90d">Last 90 days</SelectItem><SelectItem value="year">This Year</SelectItem></SelectContent></Select>
        </div>
        <div className="flex flex-col gap-2xs">
          <Label className="sp-label">Format</Label>
          <Select defaultValue="PDF"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="PDF">PDF</SelectItem><SelectItem value="CSV">CSV</SelectItem><SelectItem value="Excel">Excel</SelectItem></SelectContent></Select>
        </div>
        <Button className="w-full mt-sm"><FileText className="size-[14px] mr-xs" />Generate Report</Button>
      </div>
    )
  }

  /* ═══ DIALOG: DELETE REPORT ═══ */

  if (content === "delete-report") {
    const { reportName } = props as SlotDeleteReportProps & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <p className="sp-body text-muted-foreground">This will permanently delete <span className="font-medium text-foreground">{reportName}</span>. This action cannot be undone.</p>
        <div className="flex justify-end gap-sm">
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive"><Trash2 className="size-[14px] mr-xs" />Delete</Button>
        </div>
      </div>
    )
  }

  /* ═══ SHEET: PRODUCT DETAIL ═══ */

  if (content === "product-detail") {
    const { name, description, imageUrl, images = [], status, category, price, stock, sales, rating, createdAt } = props as SlotProductDetailProps & { parent: "sheet" }
    const allImages = images.length > 0 ? images : [imageUrl]
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="flex flex-col gap-sm">
          <div className="rounded-xl overflow-hidden bg-surface-raised dark:bg-surface-inset h-[240px] flex items-center justify-center relative p-xl">
            <img src={allImages[0]} alt={name} className="max-h-full max-w-full object-contain" />
            {allImages.length > 1 && (
              <>
                <button className="absolute left-sm top-1/2 -translate-y-1/2 size-[28px] rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground"><ChevronLeft className="size-[14px]" /></button>
                <button className="absolute right-sm top-1/2 -translate-y-1/2 size-[28px] rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground"><ChevronRight className="size-[14px]" /></button>
              </>
            )}
          </div>
          {allImages.length > 1 && (
            <div className="flex items-center gap-xs overflow-x-auto">
              {allImages.map((img, idx) => (
                <button key={idx} className={`size-[48px] rounded-lg overflow-hidden border-2 shrink-0 bg-surface-raised dark:bg-surface-inset ${idx === 0 ? "border-primary" : "border-transparent hover:border-border"}`}>
                  <img src={img} alt={`${name} ${idx + 1}`} className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-sm">
          <Badge variant="success" level="secondary" size="sm">{status}</Badge>
          <span className="sp-caption text-muted-foreground capitalize">{category}</span>
        </div>
        <p className="sp-body text-muted-foreground">{description}</p>
        <div className="grid grid-cols-2 gap-md">
          {[
            { label: "Price", value: `$${price}` },
            { label: "Stock", value: `${stock} units` },
            { label: "Sales", value: sales.toLocaleString() },
            { label: "Rating", value: `${rating} / 5.0` },
            { label: "Revenue", value: `$${(price * sales).toLocaleString()}` },
            { label: "Created", value: createdAt },
          ].map((meta) => (
            <div key={meta.label} className="rounded-xl bg-surface-raised dark:bg-surface-inset p-lg">
              <p className="sp-caption text-muted-foreground">{meta.label}</p>
              <p className="sp-body-semibold text-foreground mt-2xs">{meta.value}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-sm">
          <Button className="flex-1"><Pencil className="size-[13px] mr-xs" /> Edit Product</Button>
          <Button variant="outline" className="flex-1"><Copy className="size-[13px] mr-xs" /> Duplicate</Button>
        </div>
      </div>
    )
  }

  /* ═══ SHEET: EDIT PRODUCT ═══ */

  if (content === "edit-product") {
    const p = props as SlotEditProductProps & { parent: "sheet" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="flex flex-col gap-2xs"><Label className="sp-label">Name</Label><Input defaultValue={p.name} /></div>
        <div className="grid grid-cols-2 gap-md">
          <div className="flex flex-col gap-2xs"><Label className="sp-label">Price ($)</Label><Input type="number" defaultValue={p.price} /></div>
          <div className="flex flex-col gap-2xs"><Label className="sp-label">Stock</Label><Input type="number" defaultValue={p.stock} /></div>
        </div>
        <div className="flex flex-col gap-2xs">
          <Label className="sp-label">Status</Label>
          <Select defaultValue={p.status}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="active">Active</SelectItem><SelectItem value="draft">Draft</SelectItem><SelectItem value="archived">Archived</SelectItem></SelectContent></Select>
        </div>
        <Button className="w-full"><Pencil className="size-[14px] mr-xs" />Save Changes</Button>
      </div>
    )
  }

  /* ═══ DIALOG: ADD PRODUCT ═══ */

  if (content === "add-product") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="flex flex-col gap-2xs"><Label className="sp-label">Product Name</Label><Input placeholder="My Product" /></div>
        <div className="flex flex-col gap-2xs">
          <Label className="sp-label">Category</Label>
          <Select defaultValue="electronics"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="electronics">Electronics</SelectItem><SelectItem value="fashion">Fashion</SelectItem><SelectItem value="accessories">Accessories</SelectItem><SelectItem value="sports">Sports</SelectItem><SelectItem value="home">Home</SelectItem></SelectContent></Select>
        </div>
        <div className="grid grid-cols-2 gap-md">
          <div className="flex flex-col gap-2xs"><Label className="sp-label">Price ($)</Label><Input type="number" placeholder="49" /></div>
          <div className="flex flex-col gap-2xs"><Label className="sp-label">Stock</Label><Input type="number" placeholder="100" /></div>
        </div>
        <Button className="w-full mt-sm"><Plus className="size-[14px] mr-xs" />Add Product</Button>
      </div>
    )
  }

  /* ═══ DIALOG: ARCHIVE PRODUCT ═══ */

  if (content === "archive-product") {
    const { productName } = props as SlotArchiveProductProps & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <p className="sp-body text-muted-foreground">This will archive <span className="font-medium text-foreground">{productName}</span>. You can restore it later.</p>
        <div className="flex justify-end gap-sm">
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive"><Trash2 className="size-[14px] mr-xs" />Archive</Button>
        </div>
      </div>
    )
  }

  /* ═══ SHEET: INVOICE DETAIL ═══ */

  if (content === "invoice-detail") {
    const p = props as SlotInvoiceDetailProps & { parent: "sheet" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <Badge variant={p.status === "paid" ? "success" : p.status === "overdue" ? "destructive" : "warning"} level="secondary" size="sm">{p.statusLabel}</Badge>
        <div className="rounded-xl bg-surface-raised p-lg">
          <p className="sp-label text-muted-foreground mb-sm">Customer</p>
          <p className="sp-body-semibold text-foreground">{p.customerName}</p>
          <p className="sp-caption text-muted-foreground">{p.customerEmail}</p>
        </div>
        <div className="rounded-xl bg-surface-raised p-lg">
          <p className="sp-label text-muted-foreground mb-sm">Breakdown</p>
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-sm"><div className="flex-1"><span className="sp-body text-muted-foreground">Amount</span></div><span className="sp-body text-foreground">${p.amount.toFixed(2)}</span></div>
            <div className="flex items-center gap-sm"><div className="flex-1"><span className="sp-body text-muted-foreground">Tax</span></div><span className="sp-body text-foreground">${p.tax.toFixed(2)}</span></div>
            <div className="border-t border-border pt-xs mt-xs flex items-center gap-sm"><div className="flex-1"><span className="sp-body-semibold text-foreground">Total</span></div><span className="sp-body-semibold text-foreground">${p.total.toFixed(2)}</span></div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-md">
          {[
            { label: "Order ID", value: p.orderId },
            { label: "Issued At", value: p.issuedAt },
            { label: "Due Date", value: p.dueDate },
            { label: "Paid At", value: p.paidAt ?? "—" },
          ].map((meta) => (
            <div key={meta.label} className="rounded-xl bg-surface-raised p-lg">
              <p className="sp-caption text-muted-foreground">{meta.label}</p>
              <p className="sp-body-semibold text-foreground mt-2xs">{meta.value}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-sm">
          <Button className="flex-1"><Pencil className="size-[13px] mr-xs" />Edit Invoice</Button>
          <Button variant="outline" className="flex-1"><Download className="size-[13px] mr-xs" />Download</Button>
        </div>
      </div>
    )
  }

  /* ═══ SHEET: EDIT INVOICE ═══ */

  if (content === "edit-invoice") {
    const p = props as SlotEditInvoiceProps & { parent: "sheet" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="rounded-xl bg-surface-raised p-lg">
          <p className="sp-body-semibold text-foreground">{p.customerName}</p>
          <p className="sp-caption text-muted-foreground">{p.customerEmail}</p>
          <p className="sp-caption text-muted-foreground mt-xs">Order: {p.orderId} · ${p.total.toFixed(2)}</p>
        </div>
        <div className="flex flex-col gap-2xs">
          <Label className="sp-label">Status</Label>
          <Select defaultValue={p.status}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="paid">Paid</SelectItem><SelectItem value="pending">Pending</SelectItem><SelectItem value="overdue">Overdue</SelectItem><SelectItem value="cancelled">Cancelled</SelectItem></SelectContent></Select>
        </div>
        <div className="flex flex-col gap-2xs">
          <Label className="sp-label">Due Date</Label>
          <Input type="date" defaultValue={p.dueDate} />
        </div>
        <Button className="w-full"><Pencil className="size-[14px] mr-xs" />Save Changes</Button>
      </div>
    )
  }

  /* ═══ DIALOG: CANCEL INVOICE ═══ */

  if (content === "cancel-invoice") {
    const { invoiceId, customerName, total } = props as SlotCancelInvoiceProps & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <p className="sp-body text-muted-foreground">This will cancel invoice <span className="font-medium text-foreground">{invoiceId}</span> for {customerName} (${total.toFixed(2)}). This action cannot be undone.</p>
        <div className="flex justify-end gap-sm">
          <Button variant="outline">Keep Invoice</Button>
          <Button variant="destructive"><XCircle className="size-[14px] mr-xs" />Cancel Invoice</Button>
        </div>
      </div>
    )
  }

  /* ═══ SHEET: EDIT USER ROLE ═══ */

  if (content === "edit-user-role") {
    const { userName, userEmail, avatarUrl, avatarFallback, currentRole } = props as SlotEditUserRoleProps & { parent: "sheet" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="flex items-center gap-sm p-lg rounded-xl bg-surface-raised">
          <Avatar className="size-[40px] ring-1 ring-ring">
            {avatarUrl && <AvatarImage src={avatarUrl} alt={userName} />}
            <AvatarFallback className="sp-body-semibold">{avatarFallback}</AvatarFallback>
          </Avatar>
          <div>
            <p className="sp-body-semibold text-foreground">{userName}</p>
            <p className="sp-caption text-muted-foreground">{userEmail}</p>
          </div>
        </div>
        <div className="flex flex-col gap-2xs">
          <Label className="sp-label">Role</Label>
          <Select defaultValue={currentRole}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="admin">Admin</SelectItem><SelectItem value="editor">Editor</SelectItem><SelectItem value="viewer">Viewer</SelectItem><SelectItem value="billing">Billing</SelectItem><SelectItem value="developer">Developer</SelectItem></SelectContent></Select>
        </div>
        <Button className="w-full"><Shield className="size-[14px] mr-xs" />Save Role</Button>
      </div>
    )
  }

  /* ═══ DIALOG: INVITE USER ═══ */

  if (content === "invite-user") {
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="flex flex-col gap-2xs"><Label className="sp-label">Full Name</Label><Input placeholder="John Doe" /></div>
        <div className="flex flex-col gap-2xs"><Label className="sp-label">Email</Label><Input placeholder="john@company.com" type="email" /></div>
        <div className="flex flex-col gap-2xs">
          <Label className="sp-label">Role</Label>
          <Select defaultValue="viewer"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="admin">Admin</SelectItem><SelectItem value="editor">Editor</SelectItem><SelectItem value="viewer">Viewer</SelectItem><SelectItem value="billing">Billing</SelectItem><SelectItem value="developer">Developer</SelectItem></SelectContent></Select>
        </div>
        <Button className="w-full mt-sm"><Mail className="size-[14px] mr-xs" />Send Invite</Button>
      </div>
    )
  }

  /* ═══ DIALOG: CANCEL SUBSCRIPTION ═══ */

  if (content === "cancel-subscription") {
    const { planName, billingDate } = props as SlotCancelSubscriptionProps & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div className="flex items-center gap-xs">
          <AlertTriangle className="size-[16px] text-destructive" />
          <span className="sp-body-semibold text-foreground">Cancel your subscription?</span>
        </div>
        <p className="sp-body text-muted-foreground">Your {planName} plan will remain active until the end of your current billing cycle ({billingDate}). After that, you'll be downgraded to the Free plan with limited features.</p>
        <div className="flex justify-end gap-sm">
          <Button variant="outline">Keep Subscription</Button>
          <Button variant="destructive">Cancel Subscription</Button>
        </div>
      </div>
    )
  }

  /* ═══ DIALOG: REMOVE PAYMENT ═══ */

  if (content === "remove-payment") {
    const { cardType, lastFour } = props as SlotRemovePaymentProps & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <p className="sp-body text-muted-foreground">{cardType} ending in {lastFour} will be removed from your account. Make sure you have another payment method configured.</p>
        <div className="flex justify-end gap-sm">
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive">Remove Card</Button>
        </div>
      </div>
    )
  }

  /* ═══ DIALOG: DELETE ACCOUNT ═══ */

  if (content === "delete-account") {
    const { onConfirm, onCancel } = props as { onConfirm?: () => void; onCancel?: () => void } & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div>
          <h3 className="sp-h4 text-foreground">Are you absolutely sure?</h3>
          <p className="sp-body text-muted-foreground mt-xs">This will permanently delete your account, all projects, team members, and data. This action cannot be undone.</p>
        </div>
        <div className="flex justify-end gap-sm">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button variant="destructive" onClick={onConfirm}>Delete Everything</Button>
        </div>
      </div>
    )
  }

  /* ═══ DIALOG: REVOKE SESSION ═══ */

  if (content === "revoke-session") {
    const { onConfirm, onCancel } = props as { onConfirm?: () => void; onCancel?: () => void } & { parent: "dialog" }
    return (
      <div {...figma("Widget", { Parent: figmaParent, Type: figmaType, Content: figmaContent, Position: figmaPosition, Breakpoint: figmaBreakpoint })} className={cn("flex flex-col gap-lg", className)}>
        <div>
          <h3 className="sp-h4 text-foreground">Revoke this session?</h3>
          <p className="sp-body text-muted-foreground mt-xs">This device will be signed out immediately. They will need to log in again to access the account.</p>
        </div>
        <div className="flex justify-end gap-sm">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button variant="destructive" onClick={onConfirm}>Revoke Session</Button>
        </div>
      </div>
    )
  }

  return null
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   SHARED META CONFIGS — Single source for header/footer
   Used by: web app pages (WidgetSheet/WidgetDialog) + DS page (renderWidget)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

const PAGE_META: Record<string, { breadcrumb?: string; title: string; actionLabel?: string; actionMobileLabel?: string; actionIcon?: string; actionVariant?: string; secondaryActionLabel?: string; secondaryActionMobileLabel?: string; secondaryActionIcon?: string }> = {
  Dashboard: { title: "Dashboard" },
  Analytics: { title: "Analytics" },
  Reports: { breadcrumb: "Dashboard", title: "Reports", actionLabel: "Generate Report", actionMobileLabel: "Generate", actionIcon: "Plus", secondaryActionLabel: "Export All", secondaryActionMobileLabel: "Export", secondaryActionIcon: "Download" },
  Orders: { breadcrumb: "Management", title: "Orders", actionLabel: "Export", actionIcon: "Download", actionVariant: "outline" },
  Products: { breadcrumb: "Management", title: "Products", actionLabel: "Add Product", actionIcon: "Plus" },
  Invoices: { breadcrumb: "Management", title: "Invoices", actionLabel: "New Invoice", actionMobileLabel: "New", actionIcon: "FileText", secondaryActionLabel: "Export", secondaryActionIcon: "Download" },
  Users: { breadcrumb: "Management", title: "Users", actionLabel: "Invite User", actionIcon: "UserPlus" },
  Profile: { breadcrumb: "Settings", title: "General" },
  Billing: { breadcrumb: "Settings", title: "Billing" },
  Settings: { breadcrumb: "Settings", title: "Notifications", actionLabel: "Save All", actionIcon: "Save" },
  Notifications: { title: "Notifications", actionLabel: "Mark all read", actionIcon: "Check", actionVariant: "outline" },
}

const SHEET_META: Record<string, { title: string; description: string; cancelLabel: string; saveLabel: string }> = {
  "order-detail": { title: "#SP-4821", description: "Order placed by Emily Zhang", cancelLabel: "Edit", saveLabel: "Cancel Order" },
  "edit-order": { title: "Edit Order", description: "#SP-4821", cancelLabel: "Cancel", saveLabel: "Save Changes" },
  "metric-detail": { title: "Metric Detail", description: "Current Balance", cancelLabel: "Close", saveLabel: "Export Data" },
  "report-detail": { title: "Revenue Report Q1", description: "RPT-2026-001", cancelLabel: "Close", saveLabel: "Download" },
  "product-detail": { title: "Product", description: "Category · ID", cancelLabel: "Close", saveLabel: "Edit Product" },
  "edit-product": { title: "Edit Product", description: "iPhone 5s · SKU-IP5S", cancelLabel: "Cancel", saveLabel: "Save Changes" },
  "invoice-detail": { title: "INV-2026-003", description: "Invoice for Emma Johnson", cancelLabel: "Close", saveLabel: "Download" },
  "edit-invoice": { title: "Edit Invoice", description: "INV-2026-003 · $264.00", cancelLabel: "Cancel", saveLabel: "Save Changes" },
  "edit-user-role": { title: "Edit Role", description: "Change role for Sarah Chen", cancelLabel: "Cancel", saveLabel: "Save Role" },
  "revenue-breakdown": { title: "Revenue Breakdown", description: "Monthly revenue performance for the past 12 months.", cancelLabel: "Close", saveLabel: "View Full Analytics" },
  "global-sales-detail": { title: "Global Sales", description: "Sales performance by region", cancelLabel: "Close", saveLabel: "Full Analytics" },
}

const DIALOG_META: Record<string, { title: string; cancelLabel: string; saveLabel: string; destructive?: boolean }> = {
  "cancel-order": { title: "Cancel order?", cancelLabel: "Keep Order", saveLabel: "Cancel Order", destructive: true },
  "delete-user": { title: "Delete user?", cancelLabel: "Cancel", saveLabel: "Delete", destructive: true },
  "discard-orders": { title: "Discard unsaved changes?", cancelLabel: "Keep Editing", saveLabel: "Discard", destructive: true },
  "discard-products": { title: "Discard unsaved changes?", cancelLabel: "Keep Editing", saveLabel: "Discard", destructive: true },
  "discard-invoices": { title: "Discard unsaved changes?", cancelLabel: "Keep Editing", saveLabel: "Discard", destructive: true },
  "discard-users": { title: "Discard unsaved changes?", cancelLabel: "Keep Editing", saveLabel: "Discard", destructive: true },
  "discard-profile": { title: "Discard unsaved changes?", cancelLabel: "Keep Editing", saveLabel: "Discard", destructive: true },
  "discard-settings": { title: "Discard unsaved changes?", cancelLabel: "Keep Editing", saveLabel: "Discard", destructive: true },
  "generate-report": { title: "Generate Report", cancelLabel: "Cancel", saveLabel: "Generate" },
  "add-product": { title: "Add Product", cancelLabel: "Cancel", saveLabel: "Add" },
  "invite-user": { title: "Invite User", cancelLabel: "Cancel", saveLabel: "Send Invite" },
  "delete-report": { title: "Delete report?", cancelLabel: "Cancel", saveLabel: "Delete", destructive: true },
  "archive-product": { title: "Archive product?", cancelLabel: "Cancel", saveLabel: "Archive", destructive: true },
  "cancel-invoice": { title: "Cancel invoice?", cancelLabel: "Keep Invoice", saveLabel: "Cancel Invoice", destructive: true },
  "cancel-subscription": { title: "Cancel subscription?", cancelLabel: "Keep Subscription", saveLabel: "Cancel Subscription", destructive: true },
  "remove-payment": { title: "Remove payment method?", cancelLabel: "Cancel", saveLabel: "Remove Card", destructive: true },
  "compare-periods": { title: "Compare Periods", cancelLabel: "Close", saveLabel: "View Analytics" },
  "sales-channels": { title: "Sales Channels", cancelLabel: "Close", saveLabel: "Add Channel" },
  "add-sales-channel": { title: "Add Sales Channel", cancelLabel: "Cancel", saveLabel: "Add Channel" },
  "delete-account": { title: "Are you absolutely sure?", cancelLabel: "Cancel", saveLabel: "Delete Everything", destructive: true },
  "revoke-session": { title: "Revoke this session?", cancelLabel: "Cancel", saveLabel: "Revoke Session", destructive: true },
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   WRAPPER COMPONENTS — Shared header/footer for web + DS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

import { SheetHeader, SheetFooter } from "@/components/ui/sheet"
import { SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { DialogHeader, DialogFooter, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import {
  AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription,
  AlertDialogAction, AlertDialogCancel,
} from "@/components/ui/alert-dialog"

/** Sheet wrapper — renders SheetHeader + children + SheetFooter from meta config */
function WidgetSheet({ content, title, description, children, onCancel, onSave, saving }: {
  content: string
  title?: string
  description?: string
  children: React.ReactNode
  onCancel?: () => void
  onSave?: () => void
  saving?: boolean
}) {
  const meta = SHEET_META[content] || { title: content, description: "", cancelLabel: "Close", saveLabel: "Save" }
  return (
    <>
      <SheetHeader>
        <SheetTitle>{title || meta.title}</SheetTitle>
        <SheetDescription>{description || meta.description}</SheetDescription>
      </SheetHeader>
      {children}
      <SheetFooter>
        <Button variant="outline" size="sm" onClick={onCancel} disabled={saving}>{meta.cancelLabel}</Button>
        <Button size="sm" onClick={onSave} disabled={saving}>
          {saving ? <><Loader2 className="size-md animate-spin mr-xs" /> Saving...</> : meta.saveLabel}
        </Button>
      </SheetFooter>
    </>
  )
}

/** Dialog wrapper — renders DialogHeader + children + DialogFooter from meta config */
function WidgetDialog({ content, children, onCancel, onSave, saving }: {
  content: string
  children: React.ReactNode
  onCancel?: () => void
  onSave?: () => void
  saving?: boolean
}) {
  const meta = DIALOG_META[content] || { title: content, cancelLabel: "Cancel", saveLabel: "OK" }
  return (
    <>
      <DialogHeader>
        <DialogTitle>{meta.title}</DialogTitle>
      </DialogHeader>
      {children}
      <DialogFooter>
        <Button variant="outline" size="sm" onClick={onCancel}>{meta.cancelLabel}</Button>
        <Button size="sm" onClick={onSave} disabled={saving}>
          {saving ? <><Loader2 className="size-md animate-spin mr-xs" /> Saving...</> : meta.saveLabel}
        </Button>
      </DialogFooter>
    </>
  )
}

/** AlertDialog wrapper — renders AlertDialogHeader + children (as description) + AlertDialogFooter */
function WidgetAlertDialog({ content, children, onAction, saving }: {
  content: string
  children: React.ReactNode
  onAction?: () => void
  saving?: boolean
}) {
  const meta = DIALOG_META[content] || { title: content, cancelLabel: "Cancel", saveLabel: "OK" }
  return (
    <>
      <AlertDialogHeader>
        <AlertDialogTitle>{meta.title}</AlertDialogTitle>
        <AlertDialogDescription asChild><div>{children}</div></AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel disabled={saving}>{meta.cancelLabel}</AlertDialogCancel>
        <AlertDialogAction variant={meta.destructive ? "destructive" : "default"} onClick={onAction} disabled={saving}>
          {saving ? <><Loader2 className="size-md animate-spin mr-xs" /> Processing...</> : meta.saveLabel}
        </AlertDialogAction>
      </AlertDialogFooter>
    </>
  )
}

export { Widget, WidgetSheet, WidgetDialog, WidgetAlertDialog, VALID_CONTENT, CONTENT_TYPE, SLOT_CONTENT_FIGMA, KPI_DATA, BREAKPOINT_FIGMA, SHEET_META, DIALOG_META, PAGE_META }
export type { WidgetParent, WidgetType, WidgetContent, WidgetBreakpoint, WidgetProps }

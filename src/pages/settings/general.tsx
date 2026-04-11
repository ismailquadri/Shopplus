import { useState, useEffect, useCallback } from "react"
import {
  Moon,
  Sun,
  Monitor,
  AlertTriangle,
  RefreshCw,
  WifiOff,
  Loader2,
  Save,
  Download,
  Trash2,
  Shield,
  Smartphone,
  Globe,
  Laptop,
  LogOut,
  Camera,
  Eye,
  EyeOff,
  Key,
  Clock,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Thumbnail } from "@/components/ui/thumbnail"
import { Widget, WidgetAlertDialog } from "@/components/ui/widget"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ButtonSkeleton } from "@/components/ui/button"
import { InputSkeleton } from "@/components/ui/input"
import { LabelSkeleton } from "@/components/ui/label"
import { AvatarSkeleton } from "@/components/ui/avatar"
import { SwitchSkeleton } from "@/components/ui/switch"
import { SelectSkeleton } from "@/components/ui/select"
import { BreadcrumbSkeleton } from "@/components/ui/breadcrumb"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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

import { useTheme } from "@/hooks/use-theme"
import { currentUser } from "@/data/users"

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

function SettingsSkeleton() {
  return (
    <div className="flex flex-col gap-lg">
      <BreadcrumbSkeleton items={2} />
      <Skeleton textStyle="sp-h3" className="w-[120px]" />
      {/* Profile */}
      <Card className="shadow-none">
        <div className="flex items-center gap-md">
          <AvatarSkeleton size="lg" />
          <div className="flex-1 min-w-0">
            <Skeleton textStyle="sp-body-semibold" className="w-[120px]" />
            <Skeleton textStyle="sp-caption" className="w-[180px] mt-3xs" />
          </div>
          <ButtonSkeleton size="sm" className="w-[80px]" />
        </div>
      </Card>
      {/* Password */}
      <Card className="shadow-none">
        <Skeleton textStyle="sp-h4" className="w-[80px] mb-md" />
        <div className="flex flex-col gap-md">
          <div className="flex flex-col gap-3xs"><LabelSkeleton className="w-[100px]" /><InputSkeleton className="w-full" /></div>
          <div className="flex flex-col gap-3xs"><LabelSkeleton className="w-[90px]" /><InputSkeleton className="w-full" /></div>
          <div className="flex flex-col gap-3xs"><LabelSkeleton className="w-[120px]" /><InputSkeleton className="w-full" /></div>
          <ButtonSkeleton size="sm" className="w-[120px]" />
        </div>
      </Card>
      {/* Sessions */}
      <Card className="shadow-none">
        <Skeleton textStyle="sp-h4" className="w-[130px] mb-md" />
        <div className="flex flex-col gap-sm">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex items-center gap-sm py-xs">
              <Skeleton className="size-[32px] rounded-lg" />
              <div className="flex-1 min-w-0">
                <Skeleton textStyle="sp-body-medium" className="w-[140px]" />
                <Skeleton textStyle="sp-caption" className="w-[100px] mt-3xs" />
              </div>
              <ButtonSkeleton size="xs" className="w-[60px]" />
            </div>
          ))}
        </div>
      </Card>
      {/* Company */}
      <Card className="shadow-none">
        <Skeleton textStyle="sp-h4" className="w-[110px] mb-md" />
        <div className="flex flex-col gap-md">
          <div className="flex flex-col gap-3xs"><LabelSkeleton className="w-[100px]" /><InputSkeleton className="w-full" /></div>
          <div className="flex flex-col gap-3xs"><LabelSkeleton className="w-[60px]" /><SelectSkeleton className="w-full" /></div>
          <div className="flex flex-col gap-3xs"><LabelSkeleton className="w-[65px]" /><SelectSkeleton className="w-full" /></div>
          <ButtonSkeleton size="sm" className="w-[100px]" />
        </div>
      </Card>
      {/* Appearance */}
      <Card className="shadow-none">
        <Skeleton textStyle="sp-h4" className="w-[100px] mb-md" />
        <div className="flex items-center gap-md">
          <div className="flex-1">
            <Skeleton textStyle="sp-body-medium" className="w-[80px]" />
            <Skeleton textStyle="sp-caption" className="w-[200px] mt-3xs" />
          </div>
          <SwitchSkeleton showLabel={false} />
        </div>
      </Card>
      {/* Danger Zone */}
      <Card className="shadow-none border-destructive/30">
        <Skeleton textStyle="sp-h4" className="w-[100px] mb-md" />
        <Skeleton textStyle="sp-body" className="w-full mb-md" />
        <ButtonSkeleton size="sm" className="w-[120px]" />
      </Card>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const sessions = [
  { id: "s1", device: "MacBook Pro", browser: "Chrome 122", location: "Ho Chi Minh City, VN", lastActive: "Active now", icon: Laptop, current: true },
  { id: "s2", device: "iPhone 15 Pro", browser: "Safari 18", location: "Ho Chi Minh City, VN", lastActive: "2h ago", icon: Smartphone, current: false },
  { id: "s3", device: "Windows Desktop", browser: "Firefox 124", location: "Hanoi, VN", lastActive: "3 days ago", icon: Globe, current: false },
]

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function GeneralSettingsPage() {
  const { theme, setTheme } = useTheme()
  const [loading, setLoading] = useState(true)
  const [connectionStatus, setConnectionStatus] = useState<"online" | "offline">("online")
  const [refreshing, setRefreshing] = useState(false)
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingCompany, setSavingCompany] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)
  const [deleteDialog, setDeleteDialog] = useState(false)
  const [revokeDialog, setRevokeDialog] = useState<string | null>(null)

  const [name, setName] = useState(currentUser.name)
  const [email, setEmail] = useState(currentUser.email)
  const [companyName, setCompanyName] = useState("ShopPulse Inc.")
  const [companyUrl, setCompanyUrl] = useState("https://shoppulse.io")
  const [language, setLanguage] = useState("en")
  const [timezone, setTimezone] = useState("utc-8")

  // Password
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showCurrentPw, setShowCurrentPw] = useState(false)
  const [showNewPw, setShowNewPw] = useState(false)

  // 2FA
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true)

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
    setTimeout(() => { setRefreshing(false); toast.success("Settings refreshed") }, 800)
  }, [])

  const handleSaveProfile = useCallback(() => {
    setSavingProfile(true)
    setTimeout(() => { setSavingProfile(false); toast.success("Profile saved") }, 800)
  }, [])

  const handleSaveCompany = useCallback(() => {
    setSavingCompany(true)
    setTimeout(() => { setSavingCompany(false); toast.success("Company details saved") }, 800)
  }, [])

  const handleChangePassword = useCallback(() => {
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }
    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters")
      return
    }
    setSavingPassword(true)
    setTimeout(() => {
      setSavingPassword(false)
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
      toast.success("Password updated successfully")
    }, 800)
  }, [newPassword, confirmPassword])

  const handleToggle2FA = useCallback((checked: boolean) => {
    setTwoFactorEnabled(checked)
    toast.success(checked ? "Two-factor authentication enabled" : "Two-factor authentication disabled")
  }, [])

  const handleRevokeSession = useCallback(() => {
    setRevokeDialog(null)
    toast.success("Session revoked successfully")
  }, [])

  const handleUploadAvatar = useCallback(() => {
    toast("Uploading avatar...")
    setTimeout(() => toast.success("Avatar updated"), 800)
  }, [])

  const handleExport = useCallback(() => {
    toast("Exporting data...")
    setTimeout(() => toast.success("Data exported successfully"), 1200)
  }, [])

  const handleDelete = useCallback(() => {
    setDeleteDialog(false)
    toast.success("Account deletion request submitted")
  }, [])

  if (loading) return <SettingsSkeleton />

  const themeOptions = [
    { value: "light", icon: Sun, label: "Light" },
    { value: "dark", icon: Moon, label: "Dark" },
    { value: "system", icon: Monitor, label: "System" },
  ] as const

  const canChangePassword = currentPassword.trim() && newPassword.trim() && confirmPassword.trim()
  const passwordMismatch = confirmPassword && newPassword !== confirmPassword

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex flex-col gap-lg">
        {/* Offline banner */}
        {connectionStatus === "offline" && (
          <div className="flex items-center gap-sm px-lg py-sm rounded-xl bg-warning-subtle border border-warning-border text-warning-subtle-foreground">
            <WifiOff className="size-[16px] shrink-0" />
            <p className="sp-body-medium flex-1">You're offline. Changes may not be saved.</p>
            <Button variant="ghost" size="xs" className="text-warning-subtle-foreground hover:text-warning" onClick={() => window.location.reload()}>
              <RefreshCw className="size-[13px]" /> Reconnect
            </Button>
          </div>
        )}

        {/* Page header */}
        <div className="flex items-center gap-sm">
          <div className="flex-1">
            <p className="sp-caption text-muted-foreground">Settings</p>
            <h1 className="sp-h3 text-foreground">General</h1>
          </div>
          <Button variant="ghost" size="icon-xs" className="text-muted-foreground hover:text-muted-foreground shrink-0" onClick={handleRefresh} aria-label="Refresh">
            <RefreshCw className={`size-[13px] ${refreshing ? "animate-spin" : ""}`} />
          </Button>
        </div>

        {refreshing ? (
          <>
            <Skeleton className="h-[140px] rounded-2xl" />
            <Skeleton className="h-[200px] rounded-2xl" />
            <Skeleton className="h-[200px] rounded-2xl" />
            <Skeleton className="h-[260px] rounded-2xl" />
            <Skeleton className="h-[200px] rounded-2xl" />
            <Skeleton className="h-[180px] rounded-2xl" />
          </>
        ) : (
          <>
            {/* Profile with Avatar */}
            <Card className="h-full">
              <Widget content="profile-settings" parent="card" position="Settings" name={name} email={email} avatarUrl={currentUser.avatarUrl} avatarFallback={currentUser.avatar} saving={savingProfile} onNameChange={setName} onEmailChange={setEmail} onSave={handleSaveProfile} onUploadAvatar={handleUploadAvatar} />
            </Card>

            {/* Password & Security */}
            <Card className="h-full">
              <Widget content="password-security" parent="card" position="Settings" currentPassword={currentPassword} newPassword={newPassword} confirmPassword={confirmPassword} showCurrentPw={showCurrentPw} showNewPw={showNewPw} saving={savingPassword} twoFactorEnabled={twoFactorEnabled} onCurrentPasswordChange={setCurrentPassword} onNewPasswordChange={setNewPassword} onConfirmPasswordChange={setConfirmPassword} onToggleShowCurrentPw={() => setShowCurrentPw(!showCurrentPw)} onToggleShowNewPw={() => setShowNewPw(!showNewPw)} onChangePassword={handleChangePassword} onToggle2FA={handleToggle2FA} />
            </Card>

            {/* Active Sessions */}
            <Card className="h-full">
              <Widget content="active-sessions" parent="card" position="Settings" sessions={sessions} onRevokeSession={(id) => setRevokeDialog(id)} onRevokeAll={() => toast.success("All other sessions revoked")} />
            </Card>

            {/* Company */}
            <Card className="h-full">
              <Widget content="company" parent="card" position="Settings" companyName={companyName} companyUrl={companyUrl} saving={savingCompany} onCompanyNameChange={setCompanyName} onCompanyUrlChange={setCompanyUrl} onSave={handleSaveCompany} />
            </Card>

            {/* Appearance */}
            <Card className="h-full">
              <Widget content="appearance" parent="card" position="Settings" theme={theme} language={language} timezone={timezone} onThemeChange={(v) => setTheme(v as "light" | "dark" | "system")} onLanguageChange={setLanguage} onTimezoneChange={setTimezone} />
            </Card>

            {/* Danger Zone */}
            <DCard className="!border-destructive-border">
              <h3 className="sp-h4 text-destructive flex items-center gap-xs">
                <AlertTriangle className="size-[16px]" />
                Danger Zone
              </h3>
              <p className="sp-caption text-muted-foreground mt-3xs mb-lg">Irreversible actions</p>
              <div className="flex flex-col gap-md">
                <div className="flex items-center gap-sm rounded-xl border border-border dark:border-border-subtle p-lg">
                  <div className="flex-1">
                    <p className="sp-body-semibold text-foreground">Export Data</p>
                    <p className="sp-caption text-muted-foreground mt-2xs">Download all your data as a JSON file</p>
                  </div>
                  <Button variant="outline" onClick={handleExport}>
                    <Download className="size-[14px] mr-xs" /> Export
                  </Button>
                </div>
                <div className="flex items-center gap-sm rounded-xl border border-destructive-border p-lg">
                  <div className="flex-1">
                    <p className="sp-body-semibold text-foreground">Delete Account</p>
                    <p className="sp-caption text-muted-foreground mt-2xs">Permanently delete your account and all data</p>
                  </div>
                  <Button variant="destructive" onClick={() => setDeleteDialog(true)}>
                    <Trash2 className="size-[14px] mr-xs" /> Delete
                  </Button>
                </div>
              </div>
            </DCard>
          </>
        )}

        {/* Delete AlertDialog */}
        <AlertDialog open={deleteDialog} onOpenChange={setDeleteDialog}>
          <AlertDialogContent>
            <WidgetAlertDialog content="delete-account" onAction={handleDelete}>
              This will permanently delete your account, all projects, team members, and data. This action cannot be undone.
            </WidgetAlertDialog>
          </AlertDialogContent>
        </AlertDialog>

        {/* Revoke Session AlertDialog */}
        <AlertDialog open={!!revokeDialog} onOpenChange={(open) => !open && setRevokeDialog(null)}>
          <AlertDialogContent>
            <WidgetAlertDialog content="revoke-session" onAction={handleRevokeSession}>
              This device will be signed out immediately. They will need to log in again to access the account.
            </WidgetAlertDialog>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </TooltipProvider>
  )
}

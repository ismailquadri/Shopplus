import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, CheckCircle2, Loader2, Mail } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Widget } from "@/components/ui/widget"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Thumbnail } from "@/components/ui/thumbnail"
import { ShopPulseLogo } from "@/components/layout/auth-layout"
import { figma } from "@/lib/figma-dev"

export default function ForgotPasswordPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address")
      toast.error("Please enter a valid email address")
      return
    }

    setError("")
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      toast.success("Reset link sent to your email")
      setSent(true)
    }, 1200)
  }

  if (sent) {
    return (
      <Card size="lg" className="w-full max-w-[440px] border-0 shadow-none sm:border sm:shadow-sm flex flex-col gap-md items-center text-center">
        <Widget content="auth-forgot-password" parent="card" position="Auth"><Thumbnail type="icon" shape="circle" size="lg" color="success" icon={<CheckCircle2 className="size-[24px]" />} />
        <div className="flex flex-col gap-3xs">
          <h2 className="sp-h2 text-foreground">Check your email</h2>
          <p className="typo-paragraph-sm text-muted-foreground">
            We've sent a password reset link to{" "}
            <span className="font-medium text-foreground">{email}</span>
          </p>
        </div>

        <div className="flex flex-col gap-sm w-full">
          <Button variant="outline" className="w-full" asChild>
            <a href={`mailto:${email}`}>
              <Mail className="mr-xs size-md" />
              Open Email App
            </a>
          </Button>
          <p className="sp-caption text-center text-muted-foreground">
            Didn't receive the email? Check your spam folder or
            <br />
            <span
              onClick={() => setSent(false)}
              className="text-primary font-medium hover:underline cursor-pointer"
            >
              try another email
            </span>
          </p>
        </div>

        <Button variant="ghost" className="w-full" onClick={() => navigate("/auth/sign-in")}>
          <ArrowLeft />
          Back to sign in
        </Button>
      </Widget></Card>
    )
  }

  return (
    <Card size="lg" className="w-full max-w-[440px] border-0 shadow-none sm:border sm:shadow-sm flex flex-col gap-md">
      <Widget content="auth-forgot-password" parent="card" position="Auth"><div className="flex flex-col gap-md">
        <div className="flex w-fit items-center gap-xs lg:hidden" {...figma("Logo", { Type: "Full", Size: "Default" })}>
          <ShopPulseLogo size={32} />
          <span className="font-heading text-lg font-bold text-foreground">ShopPulse</span>
        </div>
        <div className="flex flex-col gap-3xs">
          <h2 className="sp-h2 text-foreground">Forgot password?</h2>
          <p className="typo-paragraph-sm text-muted-foreground">Enter your email and we'll send you a reset link</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-md">
        <div className="flex flex-col gap-3xs">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!error}
            aria-describedby={error ? "email-error" : undefined}
          />
          {error && (
            <p id="email-error" className="sp-caption text-destructive">{error}</p>
          )}
        </div>

        <div className="flex flex-col gap-xs">
          <Button type="submit" className="w-full" disabled={!email || submitting}>
            {submitting ? <Loader2 className="size-md animate-spin" /> : "Send Reset Link"}
          </Button>
          <Button variant="ghost" className="w-full" onClick={() => navigate("/auth/sign-in")}>
            <ArrowLeft />
            Back to sign in
          </Button>
        </div>
      </form>
    </Widget></Card>
  )
}

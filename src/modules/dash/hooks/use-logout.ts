"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { useI18n } from "@/i18n"

type LogoutStatus = "idle" | "submitting"

export function useLogout() {
  const router = useRouter()
  const { t } = useI18n()
  const [status, setStatus] = React.useState<LogoutStatus>("idle")
  const [error, setError] = React.useState<string | null>(null)

  const logout = React.useCallback(async () => {
    if (status === "submitting") return

    setStatus("submitting")
    setError(null)

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        headers: { accept: "application/json" },
      })

      if (!response.ok) {
        setStatus("idle")
        setError(t("error.logout.failed"))
        return
      }

      router.replace("/login")
      router.refresh()
    } catch {
      setStatus("idle")
      setError(t("error.network"))
    }
  }, [router, status, t])

  return { logout, status, error, submitting: status === "submitting" }
}

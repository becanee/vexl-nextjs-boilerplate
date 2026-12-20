"use client"

import { LogOutIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useI18n } from "@/i18n"
import { useLogout } from "../hooks/use-logout"

export function LogoutButton() {
  const { logout, submitting, error } = useLogout()
  const { t } = useI18n()

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        type="button"
        variant="outline"
        onClick={logout}
        disabled={submitting}
        aria-busy={submitting}
        className="min-h-11 gap-2 px-4"
      >
        {submitting ? (
          <>
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current"
            />
            {t("dash.loggingOut")}
          </>
        ) : (
          <>
            <LogOutIcon aria-hidden="true" className="size-4" />
            {t("dash.logout")}
          </>
        )}
      </Button>
      <p aria-live="polite" className="text-xs text-destructive empty:hidden">
        {error}
      </p>
    </div>
  )
}

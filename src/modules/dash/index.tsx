"use client"

import * as React from "react"

import { LanguageSelect } from "@/modules/auth/_shared/language-select"
import { ThemeToggle } from "@/modules/auth/_shared/theme-toggle"
import { useI18n, localeFor } from "@/i18n"
import { useDocumentTitle } from "@/i18n/use-document-title"
import type { MeUser } from "@/hooks/global/use-me"
import { LogoutButton } from "./_comp/logout-button"

export function DashModule({ user }: { user: MeUser }) {
  const { t, lang } = useI18n()
  useDocumentTitle("dash.metadata.title")

  // Format on the client so the date follows the active language, not the
  // language the server happened to render with.
  const created = React.useMemo(() => {
    const value = user.created instanceof Date ? user.created : new Date(user.created)
    return new Intl.DateTimeFormat(localeFor(lang), {
      timeZone: "Asia/Jakarta",
      dateStyle: "long",
      timeStyle: "short",
    }).format(value)
  }, [user.created, lang])

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col gap-8 px-6 py-12 sm:px-10">
      <div className="flex items-center justify-end gap-2">
        <ThemeToggle />
        <LanguageSelect />
      </div>

      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-[oklch(0.5_0.2_262)] dark:text-[oklch(0.82_0.1_250)]">
            {t("dash.signedIn")}
          </p>
          <h1 className="font-serif text-3xl tracking-tight text-foreground">
            {t("dash.greeting", {
              name: user.name ?? user.email ?? t("dash.fallbackName"),
            })}
          </h1>
        </div>
        <LogoutButton />
      </header>

      <section
        aria-labelledby="dash-account-heading"
        className="rounded-xl border border-border bg-card p-6 text-card-foreground"
      >
        <h2 id="dash-account-heading" className="text-sm font-medium text-muted-foreground">
          {t("dash.account.title")}
        </h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <dt className="text-muted-foreground">{t("dash.account.email")}</dt>
            <dd className="font-medium break-all text-foreground">{user.email}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-muted-foreground">{t("dash.account.role")}</dt>
            <dd className="font-medium text-foreground">{user.role}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-muted-foreground">{t("dash.account.created")}</dt>
            <dd className="font-medium text-foreground">{created}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-muted-foreground">{t("dash.account.google")}</dt>
            <dd className="font-medium text-foreground">
              {user.google_bind ? t("dash.yes") : t("dash.no")}
            </dd>
          </div>
        </dl>
      </section>

      <p className="text-sm leading-relaxed text-muted-foreground">{t("dash.note")}</p>
    </main>
  )
}

"use client"

import { AuthBanner } from "@/modules/auth/_shared/auth-banner"
import { useI18n } from "@/i18n"

export function LoginBanner() {
  const { t } = useI18n()

  return (
    <AuthBanner
      heading={t("login.banner.heading")}
      description={t("login.banner.description")}
      footer={t("login.banner.footer")}
    />
  )
}

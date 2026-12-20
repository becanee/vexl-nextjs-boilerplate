"use client"

import { AuthBanner } from "@/modules/auth/_shared/auth-banner"
import { useI18n } from "@/i18n"

export function RegisterBanner() {
  const { t } = useI18n()

  return (
    <AuthBanner
      heading={t("register.banner.heading")}
      description={t("register.banner.description")}
      footer={t("register.banner.footer")}
    />
  )
}

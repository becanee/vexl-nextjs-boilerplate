"use client"

import { GoogleOAuthProvider } from "@react-oauth/google"

import { AuthLayout } from "@/modules/auth/_shared/auth-layout"
import { InlineLink } from "@/modules/auth/_shared/form-controls"
import { isGoogleConfigured, useGoogleLocale } from "@/modules/auth/_shared/google-button"
import { useI18n } from "@/i18n"
import { useDocumentTitle } from "@/i18n/use-document-title"
import { RegisterBanner } from "./_comp/register-banner"
import { RegisterFormFields } from "./_comp/register-fields"
import { useRegisterForm } from "./hooks/use-register-form"

function SignInPrompt() {
  const { t } = useI18n()

  return (
    <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground">
      {t("register.hasAccount")}{" "}
      <InlineLink href="/login">{t("register.hasAccountLink")}</InlineLink>
    </p>
  )
}

export function RegisterModule({
  next,
  googleClientId,
}: {
  next?: string
  googleClientId?: string
}) {
  const form = useRegisterForm(next)
  const googleConfigured = isGoogleConfigured(googleClientId)
  const { t, lang } = useI18n()
  useDocumentTitle("register.metadata.title")
  const googleLocale = useGoogleLocale()

  const content = (
    <AuthLayout label={t("register.formLabel")} banner={<RegisterBanner />}>
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="font-serif text-2xl leading-tight tracking-tight text-foreground sm:text-[1.75rem]">
          {t("register.title")}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t("register.subtitle")}
        </p>
      </div>

      <RegisterFormFields
        values={form.values}
        errors={form.errors}
        status={form.status}
        notice={form.notice}
        googleConfigured={googleConfigured}
        onChangeEmail={form.onChangeEmail}
        onChangePassword={form.onChangePassword}
        onChangeConfirmPassword={form.onChangeConfirmPassword}
        onSubmit={form.onSubmit}
        onGoogleCredential={form.onGoogleCredential}
        onGoogleError={form.onGoogleError}
      />

      <SignInPrompt />
    </AuthLayout>
  )

  if (!googleConfigured || !googleClientId) {
    return content
  }

  return (
    <GoogleOAuthProvider key={lang} clientId={googleClientId} locale={googleLocale}>
      {content}
    </GoogleOAuthProvider>
  )
}

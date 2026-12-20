"use client"

import { GoogleOAuthProvider } from "@react-oauth/google"

import { AuthLayout } from "@/modules/auth/_shared/auth-layout"
import { InlineLink } from "@/modules/auth/_shared/form-controls"
import { isGoogleConfigured, useGoogleLocale } from "@/modules/auth/_shared/google-button"
import { useI18n } from "@/i18n"
import { useDocumentTitle } from "@/i18n/use-document-title"
import { LoginBanner } from "./_comp/login-banner"
import { LoginFormFields } from "./_comp/login-fields"
import { useLoginForm } from "./hooks/use-login-form"

function SignUpPrompt() {
  const { t } = useI18n()

  return (
    <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground">
      {t("login.noAccount")}{" "}
      <InlineLink href="/register">{t("login.noAccountLink")}</InlineLink>
    </p>
  )
}

export function LoginModule({
  next,
  googleClientId,
}: {
  next?: string
  googleClientId?: string
}) {
  const form = useLoginForm(next)
  const googleConfigured = isGoogleConfigured(googleClientId)
  const { t, lang } = useI18n()
  useDocumentTitle("login.metadata.title")
  const googleLocale = useGoogleLocale()

  const content = (
    <AuthLayout label={t("login.formLabel")} banner={<LoginBanner />}>
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="font-serif text-2xl leading-tight tracking-tight text-foreground sm:text-[1.75rem]">
          {t("login.title")}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {t("login.subtitle")}
        </p>
      </div>

      <LoginFormFields
        values={form.values}
        errors={form.errors}
        status={form.status}
        notice={form.notice}
        googleConfigured={googleConfigured}
        onChangeEmail={form.onChangeEmail}
        onChangePassword={form.onChangePassword}
        onSubmit={form.onSubmit}
        onGoogleCredential={form.onGoogleCredential}
        onGoogleError={form.onGoogleError}
      />

      <SignUpPrompt />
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

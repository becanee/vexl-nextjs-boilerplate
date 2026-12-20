"use client"

import * as React from "react"
import { GoogleLogin, useGoogleOneTapLogin } from "@react-oauth/google"
import { useTheme } from "next-themes"
import { motion } from "motion/react"

import { useI18n } from "@/i18n"
import { useElementWidth } from "./use-element-width"

export function isGoogleConfigured(clientId: string | undefined) {
  return Boolean(clientId && !clientId.startsWith("your-google-client-id"))
}

/** Locale code the Google script uses for the iframe button text. */
const GOOGLE_LOCALES = { id: "id", en: "en", jp: "ja", fr: "fr" } as const

export function useGoogleLocale() {
  const { lang } = useI18n()
  return GOOGLE_LOCALES[lang]
}

function NotConfiguredButton() {
  const { t } = useI18n()

  return (
    <div className="flex flex-col gap-1.5">
      <button
        type="button"
        disabled
        aria-describedby="google-config-note"
        className="inline-flex min-h-11 w-full items-center justify-center gap-2.5 rounded-lg border border-input bg-background px-4 text-sm font-medium text-muted-foreground"
      >
        {t("error.google.notConfigured")}
      </button>
      <p id="google-config-note" className="text-xs leading-relaxed text-muted-foreground">
        {t("error.google.configHint")}
      </p>
    </div>
  )
}

function useGoogleButtonAppearance() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => setMounted(true), [])

  return { light: mounted && resolvedTheme === "light" }
}

function GoogleLoginButton({
  onCredential,
  onError,
  disabled,
  text,
}: {
  onCredential: (credential: string) => void
  onError: () => void
  disabled: boolean
  text: "continue_with" | "signup_with"
}) {
  const { light } = useGoogleButtonAppearance()
  const { ref, width } = useElementWidth<HTMLDivElement>()

  const handleSuccess = React.useCallback(
    (response: { credential?: string }) => {
      if (response.credential) {
        onCredential(response.credential)
      } else {
        onError()
      }
    },
    [onCredential, onError]
  )

  return (
    <div
      ref={ref}
      // Reserve the button height so measuring does not shift the form (CLS).
      className="flex min-h-11 w-full items-center justify-center"
    >
      {width ? (
        <motion.div
          whileHover={disabled ? undefined : { y: -1 }}
          aria-disabled={disabled || undefined}
          // GIS renders at an exact pixel width; the wrapper must not stretch it.
          style={{ width }}
          className="shrink-0"
        >
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={onError}
            theme={light ? "outline" : "filled_black"}
            size="large"
            shape="rectangular"
            text={text}
            width={width}
            logo_alignment="center"
            use_fedcm_for_button
          />
        </motion.div>
      ) : null}
    </div>
  )
}

/**
 * One Tap needs FedCM plus a Google session and third-party sign-in permission.
 * When those are unavailable the prompt rejects with
 * "FedCM get() rejects with ..."; the button itself still works, so the hook is
 * only mounted when support is confirmed.
 */
function useOneTapSupported() {
  const [supported, setSupported] = React.useState<boolean | null>(null)

  React.useEffect(() => {
    const hasFedcm = "IdentityCredential" in window
    const permissions = navigator.permissions as
      | (Permissions & { query?: (d: { name: string }) => Promise<PermissionStatus> })
      | undefined

    if (!permissions?.query) {
      setSupported(hasFedcm)
      return
    }

    let cancelled = false
    // Only enable when the browser positively reports FedCM sign-in as usable.
    // A rejected query means the permission is unknown or blocked, and the
    // prompt would fail with a console error, so stay off.
    permissions
      .query({ name: "identity-credentials-get" })
      .then((status) => {
        if (!cancelled) setSupported(hasFedcm && status.state !== "denied")
      })
      .catch(() => {
        if (!cancelled) setSupported(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return supported
}

/**
 * Mounted only when One Tap is supported, so the hook never runs (and never
 * logs) in browsers where the prompt cannot resolve.
 */
function OneTapListener({
  onCredential,
}: {
  onCredential: (credential: string) => void
}) {
  useGoogleOneTapLogin({
    onSuccess: (response) => {
      if (response.credential) onCredential(response.credential)
    },
    // The prompt closing or failing is not a form error.
    onError: () => {},
    use_fedcm_for_prompt: true,
    cancel_on_tap_outside: true,
  })

  return null
}

/** Adds One Tap on top of the standard button. Requires GoogleOAuthProvider. */
function GoogleButtonWithOneTap({
  onCredential,
  onError,
  disabled,
}: {
  onCredential: (credential: string) => void
  onError: () => void
  disabled: boolean
}) {
  const oneTapSupported = useOneTapSupported()

  return (
    <>
      {oneTapSupported ? <OneTapListener onCredential={onCredential} /> : null}
      <GoogleLoginButton
        onCredential={onCredential}
        onError={onError}
        disabled={disabled}
        text="continue_with"
      />
    </>
  )
}

/** Shared Google entry point. One Tap is opt-in per page. */
export function GoogleSignIn({
  configured,
  onCredential,
  onError,
  disabled,
  oneTap = true,
  mode = "signin",
}: {
  configured: boolean
  onCredential: (credential: string) => void
  onError: () => void
  disabled: boolean
  oneTap?: boolean
  mode?: "signin" | "signup"
}) {
  if (!configured) {
    return <NotConfiguredButton />
  }

  if (!oneTap) {
    return (
      <GoogleLoginButton
        onCredential={onCredential}
        onError={onError}
        disabled={disabled}
        text={mode === "signup" ? "signup_with" : "continue_with"}
      />
    )
  }

  return (
    <GoogleButtonWithOneTap
      onCredential={onCredential}
      onError={onError}
      disabled={disabled}
    />
  )
}

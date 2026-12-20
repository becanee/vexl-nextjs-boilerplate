"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { useI18n, type MessageKey } from "@/i18n"
import { readApiError, type Notice } from "@/modules/auth/_shared/api-error"

export type LoginField = "email" | "password"

export type FieldMessage = { key: MessageKey; vars?: Record<string, string | number> }

export type LoginErrors = Partial<Record<LoginField, FieldMessage>>

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateLogin(values: {
  email: string
  password: string
}): LoginErrors {
  const errors: LoginErrors = {}
  const email = values.email.trim()

  if (!email) {
    errors.email = { key: "validation.email.required" }
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = { key: "validation.email.invalid" }
  }

  if (!values.password) {
    errors.password = { key: "validation.password.required" }
  }

  return errors
}

export function useLoginForm(next?: string) {
  const router = useRouter()
  const { t } = useI18n()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [errors, setErrors] = React.useState<LoginErrors>({})
  const [status, setStatus] = React.useState<"idle" | "submitting" | "done">("idle")
  const [notice, setNotice] = React.useState<Notice | null>(null)

  const destination = next && next.startsWith("/") ? next : "/dash"

  const clearError = React.useCallback((field: LoginField) => {
    setErrors((current) => {
      if (!current[field]) return current
      const copy = { ...current }
      delete copy[field]
      return copy
    })
  }, [])

  const onChangeEmail = React.useCallback(
    (value: string) => {
      setEmail(value)
      clearError("email")
      setNotice(null)
    },
    [clearError]
  )

  const onChangePassword = React.useCallback(
    (value: string) => {
      setPassword(value)
      clearError("password")
      setNotice(null)
    },
    [clearError]
  )

  const onSubmit = React.useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (status === "submitting") return

      const nextErrors = validateLogin({ email, password })
      setErrors(nextErrors)
      setNotice(null)
      if (Object.keys(nextErrors).length > 0) return

      setStatus("submitting")

      try {
        const response = await fetch("/api/auth/cred", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email: email.trim(), password }),
        })

        if (!response.ok) {
          const next = await readApiError(response, "error.login.failed")

          if (response.status === 401 && "key" in next) {
            setErrors({ password: { key: next.key } })
          } else {
            setNotice(next)
          }

          setStatus("idle")
          return
        }

        setStatus("done")
        router.replace(destination)
        router.refresh()
      } catch {
        setNotice({ key: "error.network" })
        setStatus("idle")
      }
    },
    [email, password, status, router, destination]
  )

  const onGoogleCredential = React.useCallback(
    async (credential: string) => {
      setStatus("submitting")
      setNotice(null)

      try {
        const response = await fetch("/api/auth/google", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ credential }),
        })

        if (!response.ok) {
          setNotice(await readApiError(response, "error.google.loginFailed"))
          setStatus("idle")
          return
        }

        setStatus("done")
        router.replace(destination)
        router.refresh()
      } catch {
        setNotice({ key: "error.network" })
        setStatus("idle")
      }
    },
    [router, destination]
  )

  const onGoogleError = React.useCallback(() => {
    setNotice({ key: "error.google.popupClosedLogin" })
  }, [])

  return {
    values: { email, password },
    errors,
    status,
    notice,
    t,
    onChangeEmail,
    onChangePassword,
    onSubmit,
    onGoogleCredential,
    onGoogleError,
    destination,
  }
}

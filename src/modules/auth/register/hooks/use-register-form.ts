"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { useI18n, type MessageKey } from "@/i18n"
import { readApiError, type Notice } from "@/modules/auth/_shared/api-error"

export type RegisterField = "email" | "password" | "confirmPassword"

export type FieldMessage = { key: MessageKey; vars?: Record<string, string | number> }

export type RegisterErrors = Partial<Record<RegisterField, FieldMessage>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const MIN_PASSWORD_LENGTH = 8

/** Password policy keys carry the minimum so the text is filled per language. */
export type RegisterErrorKeys = RegisterErrors

export function validateRegister(values: {
  email: string
  password: string
  confirmPassword: string
}): RegisterErrorKeys {
  const errors: RegisterErrorKeys = {}
  const email = values.email.trim()

  if (!email) {
    errors.email = { key: "validation.email.required" }
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = { key: "validation.email.invalid" }
  }

  if (!values.password) {
    errors.password = { key: "validation.password.required" }
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = {
      key: "validation.password.min",
      vars: { min: MIN_PASSWORD_LENGTH },
    }
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = { key: "validation.confirm.required" }
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = { key: "validation.confirm.mismatch" }
  }

  return errors
}

export function useRegisterForm(next?: string) {
  const router = useRouter()
  const { t } = useI18n()
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [confirmPassword, setConfirmPassword] = React.useState("")
  const [errors, setErrors] = React.useState<RegisterErrorKeys>({})
  const [status, setStatus] = React.useState<"idle" | "submitting" | "done">("idle")
  const [notice, setNotice] = React.useState<Notice | null>(null)

  const destination = next && next.startsWith("/") ? next : "/dash"

  const clearError = React.useCallback((field: RegisterField) => {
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
      clearError("confirmPassword")
      setNotice(null)
    },
    [clearError]
  )

  const onChangeConfirmPassword = React.useCallback(
    (value: string) => {
      setConfirmPassword(value)
      clearError("confirmPassword")
      setNotice(null)
    },
    [clearError]
  )

  const onSubmit = React.useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (status === "submitting") return

      const nextErrors = validateRegister({ email, password, confirmPassword })
      setErrors(nextErrors)
      setNotice(null)
      if (Object.keys(nextErrors).length > 0) return

      setStatus("submitting")

      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ email: email.trim(), password }),
        })

        if (!response.ok) {
          const next = await readApiError(response, "error.register.failed")

          if (response.status === 409 && "key" in next) {
            setErrors({ email: { key: next.key } })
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
    [email, password, confirmPassword, status, router, destination]
  )

  const onGoogleCredential = React.useCallback(
    async (credential: string) => {
      setStatus("submitting")
      setNotice(null)

      try {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ credential }),
        })

        if (!response.ok) {
          setNotice(await readApiError(response, "error.google.registerFailed"))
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
    setNotice({ key: "error.google.popupClosedRegister" })
  }, [])

  return {
    values: { email, password, confirmPassword },
    errors,
    status,
    notice,
    t,
    onChangeEmail,
    onChangePassword,
    onChangeConfirmPassword,
    onSubmit,
    onGoogleCredential,
    onGoogleError,
    destination,
  }
}

"use client"

import * as React from "react"
import { motion } from "motion/react"
import { MailIcon, LockIcon, EyeIcon, EyeOffIcon } from "lucide-react"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useI18n } from "@/i18n"
import type { MessageKey } from "@/i18n"
import type { Notice } from "./api-error"
import Link from "next/link"

export const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1]

export const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
}

export const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
}

/** Password input with a show/hide toggle. Shared by login and register. */
export function PasswordInput({
  id,
  name,
  value,
  placeholder,
  autoComplete,
  error,
  onChange,
}: {
  id: string
  name: string
  value: string
  placeholder: string
  autoComplete: "current-password" | "new-password"
  error?: string
  onChange: (value: string) => void
}) {
  const [visible, setVisible] = React.useState(false)
  const { t } = useI18n()

  return (
    <div className="relative">
      <LockIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id={id}
        name={name}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-11 pr-12 pl-9 text-base md:text-sm"
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? t("auth.password.hide") : t("auth.password.show")}
        aria-pressed={visible}
        className="absolute top-1/2 right-0 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {visible ? (
          <EyeOffIcon aria-hidden="true" className="size-4" />
        ) : (
          <EyeIcon aria-hidden="true" className="size-4" />
        )}
      </button>
    </div>
  )
}

/** Email input with the mail glyph. Shared by login and register. */
export function EmailInput({
  id,
  name,
  value,
  placeholder,
  autoComplete,
  error,
  onChange,
}: {
  id: string
  name: string
  value: string
  placeholder: string
  autoComplete: "email" | "username"
  error?: string
  onChange: (value: string) => void
}) {
  return (
    <div className="relative">
      <MailIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        id={id}
        name={name}
        type="email"
        inputMode="email"
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className="h-11 pl-9 text-base md:text-sm"
      />
    </div>
  )
}

export function FieldShell({
  id,
  label,
  error,
  children,
  trailing,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
  trailing?: React.ReactNode
}) {
  return (
    <motion.div variants={itemVariants}>
      <Field data-invalid={error ? true : undefined}>
        <div className="flex items-center justify-between gap-3">
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {trailing}
        </div>
        {children}
        {error ? (
          <FieldError id={`${id}-error`} className="text-xs">
            {error}
          </FieldError>
        ) : null}
      </Field>
    </motion.div>
  )
}

/** Resolves a validation key to the active language. */
export function useFieldMessage() {
  const { t } = useI18n()
  return (entry?: { key: MessageKey; vars?: Record<string, string | number> }) =>
    entry ? t(entry.key, entry.vars) : undefined
}

/** Primary submit button shared by both auth forms. */
export function SubmitButton({
  submitting,
  idleLabel,
  busyLabel,
}: {
  submitting: boolean
  idleLabel: string
  busyLabel: string
}) {
  return (
    <motion.button
      variants={itemVariants}
      type="submit"
      disabled={submitting}
      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-[0_1px_0_rgba(255,255,255,0.22)_inset] transition-all outline-none hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/60 active:translate-y-px disabled:cursor-wait disabled:opacity-70"
    >
      {submitting ? (
        <>
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
          />
          {busyLabel}
        </>
      ) : (
        idleLabel
      )}
    </motion.button>
  )
}

/** Server notice with an error/success variant. Receives a translatable notice. */
export function FormNotice({
  notice,
  isError,
}: {
  notice: Notice | null
  isError: boolean
}) {
  const { t } = useI18n()
  const text = notice
    ? "key" in notice
      ? t(notice.key, notice.vars)
      : notice.message
    : null

  return (
    <motion.div variants={itemVariants} aria-live="polite" aria-atomic="true">
      {text ? (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          role={isError ? "alert" : "status"}
          className={
            isError
              ? "rounded-lg border border-destructive/40 bg-destructive/8 px-3 py-2.5 text-sm text-foreground"
              : "rounded-lg border border-primary/35 bg-primary/8 px-3 py-2.5 text-sm text-foreground"
          }
        >
          {text}
        </motion.div>
      ) : null}
    </motion.div>
  )
}

export function GoogleDivider() {
  const { t } = useI18n()

  return (
    <motion.div variants={itemVariants} className="my-6 flex items-center gap-3">
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
      <span className="text-xs font-medium text-muted-foreground">
        {t("common.or")}
      </span>
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
    </motion.div>
  )
}

export function InlineLink({
  children,
  onClick,
  href,
  expanded,
}: {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  expanded?: boolean
}) {
  const className =
    "relative font-medium text-[oklch(0.5_0.2_262)] underline-offset-4 transition-colors after:absolute after:-inset-x-2 after:-inset-y-3 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 dark:text-[oklch(0.82_0.1_250)]"

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      className={className}
    >
      {children}
    </button>
  )
}

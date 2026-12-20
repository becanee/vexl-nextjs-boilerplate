"use client"

import * as React from "react"
import { motion } from "motion/react"

import { FieldDescription } from "@/components/ui/field"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  EmailInput,
  FieldShell,
  FormNotice,
  GoogleDivider,
  PasswordInput,
  SubmitButton,
  containerVariants,
  itemVariants,
  useFieldMessage,
} from "@/modules/auth/_shared/form-controls"
import { GoogleSignIn } from "@/modules/auth/_shared/google-button"
import { useI18n } from "@/i18n"
import type { Notice } from "@/modules/auth/_shared/api-error"
import type { LoginErrors } from "../hooks/use-login-form"

function ForgotPasswordLink() {
  const [open, setOpen] = React.useState(false)
  const { t } = useI18n()

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="text-xs font-medium text-[oklch(0.5_0.2_262)] underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 dark:text-[oklch(0.82_0.1_250)]"
      >
        {t("login.forgot")}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("login.forgot.title")}</DialogTitle>
            <DialogDescription>{t("login.forgot.description")}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t("common.close")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export function LoginFormFields({
  values,
  errors,
  status,
  notice,
  googleConfigured,
  onChangeEmail,
  onChangePassword,
  onSubmit,
  onGoogleCredential,
  onGoogleError,
}: {
  values: { email: string; password: string }
  errors: LoginErrors
  status: "idle" | "submitting" | "done"
  notice: Notice | null
  googleConfigured: boolean
  onChangeEmail: (value: string) => void
  onChangePassword: (value: string) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onGoogleCredential: (credential: string) => void
  onGoogleError: () => void
}) {
  const submitting = status === "submitting"
  const noticeIsError = Boolean(errors.email || errors.password)
  const { t } = useI18n()
  const resolve = useFieldMessage()

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      <motion.form
        variants={itemVariants}
        noValidate
        onSubmit={onSubmit}
        aria-busy={submitting}
        className="flex flex-col gap-5"
      >
        <FieldShell
          id="login-email"
          label={t("auth.email.label")}
          error={resolve(errors.email)}
        >
          <EmailInput
            id="login-email"
            name="email"
            value={values.email}
            placeholder={t("auth.email.placeholder")}
            autoComplete="email"
            error={resolve(errors.email)}
            onChange={onChangeEmail}
          />
        </FieldShell>

        <FieldShell
          id="login-password"
          label={t("auth.password.label")}
          error={resolve(errors.password)}
          trailing={<ForgotPasswordLink />}
        >
          <PasswordInput
            id="login-password"
            name="password"
            value={values.password}
            placeholder={t("login.password.placeholder")}
            autoComplete="current-password"
            error={resolve(errors.password)}
            onChange={onChangePassword}
          />
        </FieldShell>

        <motion.div variants={itemVariants}>
          <FieldDescription className="text-xs">{t("login.hint")}</FieldDescription>
        </motion.div>

        <SubmitButton
          submitting={submitting}
          idleLabel={t("login.submit")}
          busyLabel={t("login.submitBusy")}
        />

        <FormNotice notice={notice} isError={noticeIsError} />
      </motion.form>

      <GoogleDivider />

      <motion.div variants={itemVariants}>
        <GoogleSignIn
          configured={googleConfigured}
          onCredential={onGoogleCredential}
          onError={onGoogleError}
          disabled={submitting}
        />
      </motion.div>
    </motion.div>
  )
}

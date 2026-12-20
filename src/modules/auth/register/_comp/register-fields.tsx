"use client"

import * as React from "react"
import { motion } from "motion/react"

import { FieldDescription } from "@/components/ui/field"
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
import { MIN_PASSWORD_LENGTH, type RegisterErrors } from "../hooks/use-register-form"

export function RegisterFormFields({
  values,
  errors,
  status,
  notice,
  googleConfigured,
  onChangeEmail,
  onChangePassword,
  onChangeConfirmPassword,
  onSubmit,
  onGoogleCredential,
  onGoogleError,
}: {
  values: { email: string; password: string; confirmPassword: string }
  errors: RegisterErrors
  status: "idle" | "submitting" | "done"
  notice: Notice | null
  googleConfigured: boolean
  onChangeEmail: (value: string) => void
  onChangePassword: (value: string) => void
  onChangeConfirmPassword: (value: string) => void
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void
  onGoogleCredential: (credential: string) => void
  onGoogleError: () => void
}) {
  const submitting = status === "submitting"
  const noticeIsError = Boolean(errors.email || errors.password || errors.confirmPassword)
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
          id="register-email"
          label={t("auth.email.label")}
          error={resolve(errors.email)}
        >
          <EmailInput
            id="register-email"
            name="email"
            value={values.email}
            placeholder={t("auth.email.placeholder")}
            autoComplete="email"
            error={resolve(errors.email)}
            onChange={onChangeEmail}
          />
        </FieldShell>

        <FieldShell
          id="register-password"
          label={t("auth.password.label")}
          error={resolve(errors.password)}
        >
          <PasswordInput
            id="register-password"
            name="password"
            value={values.password}
            placeholder={t("register.password.placeholder", { min: MIN_PASSWORD_LENGTH })}
            autoComplete="new-password"
            error={resolve(errors.password)}
            onChange={onChangePassword}
          />
        </FieldShell>

        <FieldShell
          id="register-confirm-password"
          label={t("register.confirm.label")}
          error={resolve(errors.confirmPassword)}
        >
          <PasswordInput
            id="register-confirm-password"
            name="confirmPassword"
            value={values.confirmPassword}
            placeholder={t("register.confirm.placeholder")}
            autoComplete="new-password"
            error={resolve(errors.confirmPassword)}
            onChange={onChangeConfirmPassword}
          />
        </FieldShell>

        <motion.div variants={itemVariants}>
          <FieldDescription className="text-xs">{t("register.hint")}</FieldDescription>
        </motion.div>

        <SubmitButton
          submitting={submitting}
          idleLabel={t("register.submit")}
          busyLabel={t("register.submitBusy")}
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

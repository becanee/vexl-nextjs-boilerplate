"use client"

import { useEffect } from "react"

import { useI18n, type MessageKey } from "@/i18n"

/**
 * Keeps document.title in the active language. The server renders the title
 * from the language cookie, but a switch without a reload must update it too.
 */
export function useDocumentTitle(key: MessageKey) {
  const { t } = useI18n()

  useEffect(() => {
    document.title = t(key)
  }, [t, key])
}

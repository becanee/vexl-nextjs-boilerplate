// Plain module: shared by the client store (index.tsx) and the server helpers
// (server.ts). Must NOT have "use client", or server imports see proxies.

import { en } from "./en"
import { fr } from "./fr"
import { id, type Messages } from "./id"
import { jp } from "./jp"

export type Lang = "id" | "en" | "jp" | "fr"
export type MessageKey = keyof Messages

export const DICTS: Record<Lang, Messages> = { id, en, jp, fr }

export const LANGS: { value: Lang; label: string }[] = [
  { value: "id", label: "Bahasa Indonesia" },
  { value: "en", label: "English" },
  { value: "jp", label: "日本語" },
  { value: "fr", label: "Français" },
]

export const DEFAULT_LANG: Lang = "en"

export const LANG_COOKIE = "vexl.lang"
export const LANG_STORAGE_KEY = "vexl.lang"

export function isLang(value: unknown): value is Lang {
  return value === "id" || value === "en" || value === "jp" || value === "fr"
}

export function interpolate(
  text: string,
  vars?: Record<string, string | number>
) {
  if (!vars) return text
  return text.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(vars[key] ?? `{${key}}`)
  )
}

export function translate(
  lang: Lang,
  key: MessageKey,
  vars?: Record<string, string | number>
) {
  return interpolate(DICTS[lang][key], vars)
}

/** Locale code for Intl formatters (dates, numbers). */
export function localeFor(lang: Lang) {
  if (lang === "id") return "id-ID"
  if (lang === "jp") return "ja-JP"
  if (lang === "fr") return "fr-FR"
  return "en-US"
}

/** BCP 47 tag for the `lang` attribute and the GIS script. */
export function htmlLangFor(lang: Lang) {
  if (lang === "jp") return "ja"
  return lang
}

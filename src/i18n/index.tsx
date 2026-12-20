"use client"

import { useCallback, useSyncExternalStore, type ReactNode } from "react"

import {
  DEFAULT_LANG,
  LANG_COOKIE,
  LANG_STORAGE_KEY,
  htmlLangFor,
  isLang,
  translate,
  type Lang,
  type MessageKey,
} from "./config"

export {
  DEFAULT_LANG,
  DICTS,
  LANGS,
  htmlLangFor,
  isLang,
  localeFor,
  translate,
  type Lang,
  type MessageKey,
} from "./config"

const listeners = new Set<() => void>()

function writeCookie(next: Lang) {
  document.cookie = `${LANG_COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`
}

let lang: Lang = DEFAULT_LANG
let initialized = false

/** Runs once on the client: stored choice wins, otherwise EN. */
function ensureInitialized() {
  if (initialized || typeof window === "undefined") return
  initialized = true

  const saved = localStorage.getItem(LANG_STORAGE_KEY)
  const next = isLang(saved) ? saved : DEFAULT_LANG
  lang = next
  document.documentElement.lang = htmlLangFor(next)
  writeCookie(next)
}

export function setLang(next: Lang) {
  ensureInitialized()
  lang = next
  localStorage.setItem(LANG_STORAGE_KEY, next)
  writeCookie(next)
  document.documentElement.lang = htmlLangFor(next)
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  ensureInitialized()
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const getSnapshot = () => lang
const getServerSnapshot = () => DEFAULT_LANG

/** Current language plus a typed translate function. */
export function useI18n() {
  const current = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  const t = useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) =>
      translate(current, key, vars),
    [current]
  )

  return { lang: current, setLang, t }
}

/**
 * Language root. There is no third-party locale library here, so this only
 * marks the boundary; components read the language through `useI18n`.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  return <>{children}</>
}

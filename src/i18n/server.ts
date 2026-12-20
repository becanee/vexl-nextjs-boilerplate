// Server-only: read the language cookie so metadata and server components
// render in the same language the browser last chose.

import { cookies } from "next/headers"

import {
  DEFAULT_LANG,
  LANG_COOKIE,
  isLang,
  localeFor,
  translate,
  type Lang,
  type MessageKey,
} from "./config"

export { localeFor }

export async function getServerLang(): Promise<Lang> {
  const store = await cookies()
  const value = store.get(LANG_COOKIE)?.value
  return isLang(value) ? value : DEFAULT_LANG
}

export function serverTranslate(
  lang: Lang,
  key: MessageKey,
  vars?: Record<string, string | number>
) {
  return translate(lang, key, vars)
}

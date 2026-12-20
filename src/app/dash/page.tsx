import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import type { Metadata } from "next"

import { AUTH_COOKIE } from "@/hooks/global/jose-helper"
import { resolveSession } from "@/hooks/global/use-me"
import { getServerLang, serverTranslate } from "@/i18n/server"
import { DashModule } from "@/modules/dash"

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang()

  return {
    title: serverTranslate(lang, "dash.metadata.title"),
    description: serverTranslate(lang, "dash.metadata.description"),
  }
}

export default async function DashPage() {
  const cookieStore = await cookies()
  const resolved = await resolveSession(cookieStore.get(AUTH_COOKIE)?.value)

  if (resolved.status === "invalid") {
    redirect("/login?next=/dash")
  }

  return <DashModule user={resolved.user} />
}

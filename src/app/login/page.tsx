import type { Metadata } from "next"

import { LoginModule } from "@/modules/auth/login"
import { getServerLang, serverTranslate } from "@/i18n/server"

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang()

  return {
    title: serverTranslate(lang, "login.metadata.title"),
    description: serverTranslate(lang, "login.metadata.description"),
  }
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>
}) {
  const { next } = await searchParams

  return (
    <LoginModule
      next={next}
      googleClientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
    />
  )
}

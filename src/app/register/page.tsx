import type { Metadata } from "next"

import { RegisterModule } from "@/modules/auth/register"
import { getServerLang, serverTranslate } from "@/i18n/server"

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang()

  return {
    title: serverTranslate(lang, "register.metadata.title"),
    description: serverTranslate(lang, "register.metadata.description"),
  }
}

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>
}) {
  const { next } = await searchParams

  return (
    <RegisterModule
      next={next}
      googleClientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
    />
  )
}

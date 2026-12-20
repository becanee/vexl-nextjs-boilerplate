"use client"

import * as React from "react"
import { GlobeIcon } from "lucide-react"

import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { LANGS, useI18n, type Lang } from "@/i18n"

/** Language switcher for the header of the auth pages and the dashboard. */
export function LanguageSelect({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n()

  return (
    <div className="flex items-center gap-2">
      <GlobeIcon
        aria-hidden="true"
        className="size-4 text-muted-foreground"
      />
      <NativeSelect
        size="sm"
        aria-label={t("language.label")}
        value={lang}
        onChange={(event) => setLang(event.target.value as Lang)}
        className={className}
      >
        {LANGS.map((entry) => (
          <NativeSelectOption key={entry.value} value={entry.value}>
            {entry.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  )
}

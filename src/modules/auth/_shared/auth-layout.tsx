"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { LanguageSelect } from "./language-select"
import { ThemeToggle } from "./theme-toggle"

const EASE_OUT = [0.23, 1, 0.32, 1] as const

/** Two-column auth shell: banner left, form right, stacked below `lg`. */
export function AuthLayout({
  banner,
  label,
  children,
}: {
  banner: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  const reduced = !!useReducedMotion()

  return (
    <main className="flex min-h-dvh flex-col bg-background text-foreground lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      {banner}

      <section
        aria-label={label}
        className="flex flex-1 flex-col items-stretch px-6 py-6 sm:px-10 lg:px-14 lg:py-12"
      >
        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          <LanguageSelect />
        </div>

        <div className="flex flex-1 flex-col items-center justify-center">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: reduced ? 0 : 0.1 }}
            className="w-full max-w-sm"
          >
            {children}
          </motion.div>
        </div>
      </section>
    </main>
  )
}

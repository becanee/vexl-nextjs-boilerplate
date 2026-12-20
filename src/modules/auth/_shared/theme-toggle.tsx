"use client"

import * as React from "react"
import { useTheme } from "next-themes"

type ThemeName = "light" | "dark"

/**
 * next-themes applies the class from an inline script before React hydrates,
 * so the DOM class is the reliable source; `resolvedTheme` can still be stale
 * during the first paint. The toggle reads the class and keeps it in sync.
 */
function readAppliedTheme(): ThemeName {
  if (typeof document === "undefined") return "light"
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

function useAppliedTheme() {
  const { setTheme } = useTheme()
  const [theme, setThemeState] = React.useState<ThemeName>("light")

  React.useEffect(() => {
    setThemeState(readAppliedTheme())

    const observer = new MutationObserver(() => {
      setThemeState(readAppliedTheme())
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [])

  const choose = React.useCallback(
    (next: ThemeName) => {
      setTheme(next)
      setThemeState(next)
    },
    [setTheme]
  )

  return { theme, choose }
}

/** Theme toggle: exactly two states, light and dark. No "system" option. */
export function ThemeToggle() {
  const { theme, choose } = useAppliedTheme()

  return (
    <div
      role="group"
      aria-label="Theme"
      className="flex items-center rounded-lg border border-input p-0.5"
    >
      <ThemeButton
        label="Light"
        active={theme === "light"}
        onClick={() => choose("light")}
        icon={<SunIcon />}
      />
      <ThemeButton
        label="Dark"
        active={theme === "dark"}
        onClick={() => choose("dark")}
        icon={<MoonIcon />}
      />
    </div>
  )
}

function ThemeButton({
  label,
  active,
  onClick,
  icon,
}: {
  label: string
  active: boolean
  onClick: () => void
  icon: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={
        "inline-flex size-11 items-center justify-center rounded-[min(var(--radius-md),8px)] transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:size-7 " +
        (active
          ? "bg-foreground/10 text-foreground"
          : "text-muted-foreground hover:text-foreground")
      }
    >
      {icon}
    </button>
  )
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z" />
    </svg>
  )
}

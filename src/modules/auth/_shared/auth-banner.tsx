"use client"

import * as React from "react"
import { motion, useReducedMotion, useTransform } from "motion/react"

import { useI18n } from "@/i18n"
import { usePointerParallax } from "./use-pointer-parallax"

const EASE_OUT = [0.23, 1, 0.32, 1] as const

function SignalMark({ reduced }: { reduced: boolean }) {
  const draw = reduced
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration: 1.6, ease: EASE_OUT, delay: 0.2 },
      }

  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="size-11 shrink-0 overflow-visible sm:size-12"
      fill="none"
    >
      <circle cx="60" cy="60" r="52" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
      <circle cx="60" cy="60" r="36" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />
      <motion.path
        d="M60 8 A52 52 0 0 1 112 60"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        {...draw}
      />
      <motion.path
        d="M60 24 A36 36 0 0 0 24 60"
        stroke="currentColor"
        strokeOpacity="0.75"
        strokeWidth="1.5"
        strokeLinecap="round"
        {...draw}
      />
      <motion.path
        d="M22 82 L60 66 L98 82"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduced ? undefined : { pathLength: 0 }}
        animate={reduced ? undefined : { pathLength: 1 }}
        transition={reduced ? undefined : { duration: 0.7, ease: EASE_OUT, delay: 1 }}
      />
      <motion.circle
        cx="60"
        cy="66"
        r="4.5"
        fill="currentColor"
        initial={reduced ? undefined : { scale: 0, opacity: 0 }}
        animate={reduced ? undefined : { scale: 1, opacity: 1 }}
        transition={reduced ? undefined : { duration: 0.4, ease: EASE_OUT, delay: 1.45 }}
        style={{ transformOrigin: "60px 66px" }}
      />
    </svg>
  )
}

/**
 * The left panel shared by every auth page. Copy changes per page; layout,
 * palette, and motion stay identical so login and register read as one screen.
 */
export function AuthBanner({
  heading,
  description,
  footer,
}: {
  heading: React.ReactNode
  description: React.ReactNode
  footer: React.ReactNode
}) {
  const reduced = !!useReducedMotion()
  const { t } = useI18n()
  const parallax = usePointerParallax<HTMLDivElement>()
  const ringX = useTransform(parallax.x, [-1, 1], [-18, 18])
  const ringY = useTransform(parallax.y, [-1, 1], [-14, 14])
  const glowX = useTransform(parallax.x, [-1, 1], [10, -10])
  const glowY = useTransform(parallax.y, [-1, 1], [8, -8])

  const reveal = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE_OUT, delay },
        }

  return (
    <section
      ref={parallax.ref}
      onPointerMove={parallax.onPointerMove}
      onPointerLeave={parallax.onPointerLeave}
      aria-label="VEXL"
      className="relative isolate flex min-h-[15rem] flex-col justify-between overflow-hidden bg-[oklch(0.16_0.035_262)] px-6 py-7 text-[oklch(0.97_0.012_262)] sm:px-10 sm:py-10 lg:min-h-dvh lg:px-14 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 85% 8%, oklch(0.52 0.19 262 / 0.38) 0%, oklch(0.52 0.19 262 / 0) 58%), linear-gradient(160deg, oklch(0.22 0.06 262) 0%, oklch(0.16 0.035 262) 48%, oklch(0.12 0.04 265) 100%)",
        }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-32 -z-10 size-[26rem] rounded-full sm:size-[34rem]"
        style={{
          x: glowX,
          y: glowY,
          background:
            "radial-gradient(closest-side, oklch(0.6 0.18 262 / 0.42), oklch(0.6 0.18 262 / 0))",
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-28 top-1/2 -z-10 hidden w-[42rem] -translate-y-1/2 text-[oklch(0.7_0.17_258)] opacity-75 sm:block lg:-right-20 lg:w-[46rem]"
        fill="none"
      >
        <motion.g style={{ x: ringX, y: ringY }}>
          <circle cx="300" cy="300" r="280" stroke="currentColor" strokeOpacity="0.16" />
          <circle cx="300" cy="300" r="220" stroke="currentColor" strokeOpacity="0.22" />
          <circle cx="300" cy="300" r="160" stroke="currentColor" strokeOpacity="0.3" />
          <motion.path
            d="M300 20 A280 280 0 0 1 580 300"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            initial={reduced ? undefined : { pathLength: 0 }}
            animate={reduced ? undefined : { pathLength: 1 }}
            transition={reduced ? undefined : { duration: 2.2, ease: EASE_OUT, delay: 0.15 }}
          />
          <motion.path
            d="M300 80 A220 220 0 0 0 80 300"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            initial={reduced ? undefined : { pathLength: 0 }}
            animate={reduced ? undefined : { pathLength: 1 }}
            transition={reduced ? undefined : { duration: 2, ease: EASE_OUT, delay: 0.35 }}
          />
          <g stroke="currentColor" strokeOpacity="0.38">
            {Array.from({ length: 24 }).map((_, index) => {
              const angle = (index / 24) * Math.PI * 2
              const inner = 196
              const outer = index % 6 === 0 ? 186 : 190
              return (
                <line
                  key={index}
                  x1={300 + Math.cos(angle) * inner}
                  y1={300 + Math.sin(angle) * inner}
                  x2={300 + Math.cos(angle) * outer}
                  y2={300 + Math.sin(angle) * outer}
                />
              )
            })}
          </g>
        </motion.g>
      </svg>

      <motion.header {...reveal(0.05)} className="flex items-center gap-3">
        <SignalMark reduced={reduced} />
        <span className="font-serif text-2xl tracking-tight text-[oklch(0.97_0.012_262)] sm:text-[1.75rem]">
          VEXL
        </span>
        <span className="ml-auto hidden text-xs text-[oklch(0.78_0.04_262)] sm:block">
          {t("auth.banner.workspace")}
        </span>
      </motion.header>

      <div className="mt-10 max-w-md lg:mt-0">
        <motion.h1
          {...reveal(0.25)}
          className="font-serif text-3xl leading-[1.08] tracking-tight text-balance text-[oklch(0.97_0.012_262)] sm:text-4xl lg:text-[3.25rem]"
        >
          {heading}
        </motion.h1>
        <motion.p
          {...reveal(0.35)}
          className="mt-4 max-w-sm text-sm leading-relaxed text-[oklch(0.84_0.03_262)] sm:text-base"
        >
          {description}
        </motion.p>
      </div>

      <motion.footer
        {...reveal(0.45)}
        className="mt-10 hidden items-center gap-4 text-xs text-[oklch(0.78_0.04_262)] sm:flex"
      >
        <span className="h-px w-10 bg-[oklch(0.7_0.17_258)]/60" aria-hidden="true" />
        <span>{footer}</span>
      </motion.footer>
    </section>
  )
}

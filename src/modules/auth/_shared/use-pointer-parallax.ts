"use client"

import * as React from "react"
import { useMotionValue, useReducedMotion, useSpring } from "motion/react"

/**
 * Normalized pointer offset (-1..1) relative to an element's center.
 * A subtle depth cue that only moves while the pointer moves.
 */
export function usePointerParallax<T extends HTMLElement>() {
  const prefersReducedMotion = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.4 })

  const ref = React.useRef<T>(null)

  const onPointerMove = React.useCallback(
    (event: React.PointerEvent<T>) => {
      if (prefersReducedMotion) return
      const node = ref.current
      if (!node) return

      const rect = node.getBoundingClientRect()
      rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2)
      rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2)
    },
    [prefersReducedMotion, rawX, rawY]
  )

  const onPointerLeave = React.useCallback(() => {
    rawX.set(0)
    rawY.set(0)
  }, [rawX, rawY])

  return { ref, x, y, onPointerMove, onPointerLeave }
}

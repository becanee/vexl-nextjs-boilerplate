"use client"

import * as React from "react"

/**
 * Measured pixel width of an element. Google Identity Services draws its
 * button at an exact pixel width inside an iframe; stretching that iframe with
 * CSS leaves a visible band, so the width is measured and passed through.
 */
export function useElementWidth<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [width, setWidth] = React.useState<number | null>(null)

  React.useEffect(() => {
    const node = ref.current
    if (!node) return

    const update = () => {
      // Floor so the iframe never overflows its container by a subpixel.
      const next = Math.floor(node.getBoundingClientRect().width)
      setWidth(next > 0 ? next : null)
    }

    update()

    if (typeof ResizeObserver === "undefined") return

    const observer = new ResizeObserver(update)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return { ref, width }
}

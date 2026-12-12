"use client"

import { useEffect } from "react"

/** Reports the Google Ads click-to-call conversion for every telephone link. */
export default function CallConversionTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return

      const link = target.closest<HTMLAnchorElement>('a[href^="tel:"]')
      if (link) window.gtag_report_conversion?.(link.href)
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return null
}

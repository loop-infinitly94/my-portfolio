"use client"

import { useEffect } from "react"

// Plays the motion of [data-reveal] blocks once they scroll into view.
// Content is visible without JavaScript and with reduced motion.
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          target.classList.remove("wait")
          target.classList.add("on")
          observer.unobserve(target)
        }
      },
      { threshold: 0.2 },
    )
    for (const element of document.querySelectorAll("[data-reveal]")) {
      // Only hide what is still below the screen, so nothing visible blinks out.
      if (element.getBoundingClientRect().top > innerHeight) element.classList.add("wait")
      observer.observe(element)
    }
    return () => observer.disconnect()
  }, [])
  return null
}

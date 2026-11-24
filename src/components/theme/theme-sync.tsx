"use client"

import { useLayoutEffect } from "react"

import {
  applyTheme,
  DARK_SCHEME_QUERY,
  getStoredTheme,
  THEME_STORAGE_KEY,
} from "@/lib/theme"

/**
 * Keeps the theme class on <html> correct after hydration:
 * - re-applies it after React Strict Mode's development remount, which
 *   resets <html> attributes to what the JSX declares;
 * - follows OS light/dark changes while the preference is "system";
 * - picks up preference changes made in other tabs.
 */
export function ThemeSync() {
  useLayoutEffect(() => {
    applyTheme()

    const media = window.matchMedia(DARK_SCHEME_QUERY)
    const onSystemChange = () => {
      if (getStoredTheme() === "system") applyTheme("system")
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY || event.key === null) applyTheme()
    }

    media.addEventListener("change", onSystemChange)
    window.addEventListener("storage", onStorage)
    return () => {
      media.removeEventListener("change", onSystemChange)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  return null
}

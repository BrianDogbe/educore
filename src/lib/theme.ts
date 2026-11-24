/**
 * Light/dark theme support.
 *
 * The resolved theme is expressed as a `dark` class on <html>, which is what
 * the `dark:` variant in globals.css and the shadcn/ui tokens key off.
 * A user preference ("light" | "dark") is persisted in localStorage; when
 * none is stored the theme follows the operating system ("system").
 *
 * The preference is applied before first paint by an inline <head> script
 * (see components/theme/theme-script.tsx) rather than read from a cookie on
 * the server, so the root layout stays statically prerenderable under
 * Cache Components.
 */

export type ThemePreference = "light" | "dark" | "system"
export type ResolvedTheme = "light" | "dark"

export const THEME_STORAGE_KEY = "educore-theme"
export const DARK_SCHEME_QUERY = "(prefers-color-scheme: dark)"

export function getStoredTheme(): ThemePreference {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (value === "light" || value === "dark") return value
  } catch {
    // localStorage can be unavailable (privacy mode, sandboxed iframes).
  }
  return "system"
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference !== "system") return preference
  return window.matchMedia(DARK_SCHEME_QUERY).matches ? "dark" : "light"
}

export function applyTheme(preference: ThemePreference = getStoredTheme()) {
  const resolved = resolveTheme(preference)
  const root = document.documentElement
  root.classList.toggle("dark", resolved === "dark")
  root.style.colorScheme = resolved
}

export function setTheme(preference: ThemePreference) {
  try {
    if (preference === "system") {
      window.localStorage.removeItem(THEME_STORAGE_KEY)
    } else {
      window.localStorage.setItem(THEME_STORAGE_KEY, preference)
    }
  } catch {
    // Still apply for this page view even if it can't be persisted.
  }
  applyTheme(preference)
}

/**
 * Inline, dependency-free equivalent of `applyTheme()` that runs while the
 * HTML is parsed. Keep it in sync with the functions above.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});var d=t==="dark"||(t!=="light"&&window.matchMedia(${JSON.stringify(
  DARK_SCHEME_QUERY
)}).matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light"}catch(e){}})()`

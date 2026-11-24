import { themeInitScript } from "@/lib/theme"

/**
 * Applies the stored/system theme before first paint. Render inside <head>
 * in the root layout; <html> must have `suppressHydrationWarning` because
 * this script changes its class and style before React hydrates.
 */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
}

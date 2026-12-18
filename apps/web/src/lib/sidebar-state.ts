/**
 * The sidebar provider writes a sidebar_state cookie on every toggle, but
 * nothing read it back, so the collapsed state was lost on reload (#937).
 * Reading it back: a cookie value of "true"/"false" wins; anything else
 * falls back to the default.
 */
export const SIDEBAR_COOKIE_NAME = "sidebar_state"

export function readSidebarStateFromCookie(cookieString: string | undefined, defaultOpen: boolean): boolean {
  if (!cookieString) return defaultOpen
  const match = cookieString.match(new RegExp(`(?:^|; )${SIDEBAR_COOKIE_NAME}=([^;]*)`))
  if (!match) return defaultOpen
  if (match[1] === "true") return true
  if (match[1] === "false") return false
  return defaultOpen
}

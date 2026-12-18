import { describe, expect, it } from "vitest"

import { readSidebarStateFromCookie } from "./sidebar-state.ts"

describe("readSidebarStateFromCookie", () => {
  it("reads the collapsed state from the cookie", () => {
    expect(readSidebarStateFromCookie("sidebar_state=false; other=1", true)).toBe(false)
  })

  it("reads the expanded state from the cookie", () => {
    expect(readSidebarStateFromCookie("other=1; sidebar_state=true", false)).toBe(true)
  })

  it("falls back to the default when the cookie is absent", () => {
    expect(readSidebarStateFromCookie("other=1", true)).toBe(true)
    expect(readSidebarStateFromCookie(undefined, false)).toBe(false)
  })

  it("falls back to the default on an unrecognized value", () => {
    expect(readSidebarStateFromCookie("sidebar_state=yes", true)).toBe(true)
  })
})

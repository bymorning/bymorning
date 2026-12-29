import { configure } from "@solidjs/testing-library"
import { afterAll } from "vitest"
import type {} from "vitest/jsdom"
import { trackTimers } from "./timers"

// findBy/waitFor default to 1 s, which a loaded two-vCPU CI runner occasionally exceeds in long interaction tests.
// A passing wait returns immediately; only a genuinely stuck one costs the full time.
configure({ asyncUtilTimeout: 5_000 })

// Cancel the timers a file leaves pending, so none fires after jsdom is torn down (see trackTimers). This hook is
// registered first, so it runs after every file's own afterAll.
const timers = trackTimers(globalThis)
afterAll(() => timers.close())

Object.defineProperties(globalThis, {
  localStorage: Object.getOwnPropertyDescriptor(jsdom.window, "localStorage")!,
})

Object.defineProperty(window, "ResizeObserver", {
  configurable: true,
  writable: true,
  value: class implements ResizeObserver {
    disconnect() {}
    observe() {}
    unobserve() {}
  },
})

Object.defineProperty(window, "matchMedia", {
  configurable: true,
  writable: true,
  value: (media: string): MediaQueryList => ({
    matches: false,
    media,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent: () => false,
  }),
})

Object.defineProperty(window, "scrollTo", {
  configurable: true,
  writable: true,
  value() {},
})

// jsdom lacks the Web Animations API; toast.tsx calls element.animate in pulseToast.
Object.defineProperty(Element.prototype, "animate", {
  configurable: true,
  writable: true,
  value: () => ({
    finished: Promise.resolve(),
    cancel() {},
    finish() {},
    onfinish: null,
  }),
})

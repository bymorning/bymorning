type Timers = Pick<typeof globalThis, "setTimeout" | "clearTimeout" | "setInterval" | "clearInterval">
type Handle = ReturnType<typeof setTimeout>

/**
 * Track the timers a test file schedules, so the file can cancel them when it ends.
 *
 * Vitest's jsdom environment leaves Node's timers on the global (`window` is the global), so closing jsdom does not
 * stop them. A timer that a component scheduled shortly before the file ended, such as Kobalte's tooltip warm-up or its
 * focus-scope unmount event, then fires after teardown has removed `window` and restored Node's `CustomEvent`. It
 * throws, and Vitest fails a run in which every test passed. `close` cancels the pending timers and drops any that are
 * scheduled later, as a browser does when the page goes away.
 */
export function trackTimers(target: Timers) {
  const original = {
    setTimeout: target.setTimeout,
    clearTimeout: target.clearTimeout,
    setInterval: target.setInterval,
    clearInterval: target.clearInterval,
  }
  const timeouts = new Set<Handle>()
  const intervals = new Set<Handle>()
  let closed = false

  target.setTimeout = ((callback: (...args: unknown[]) => void, delay?: number, ...args: unknown[]) => {
    const handle: Handle = original.setTimeout(() => {
      timeouts.delete(handle)
      if (!closed) callback(...args)
    }, delay)
    timeouts.add(handle)
    return handle
  }) as typeof setTimeout
  target.clearTimeout = ((handle?: Handle) => {
    if (handle !== undefined) timeouts.delete(handle)
    original.clearTimeout(handle)
  }) as typeof clearTimeout
  target.setInterval = ((callback: (...args: unknown[]) => void, delay?: number, ...args: unknown[]) => {
    const handle: Handle = original.setInterval(() => {
      if (!closed) callback(...args)
    }, delay)
    intervals.add(handle)
    return handle
  }) as typeof setInterval
  target.clearInterval = ((handle?: Handle) => {
    if (handle !== undefined) intervals.delete(handle)
    original.clearInterval(handle)
  }) as typeof clearInterval

  return {
    close() {
      closed = true
      for (const handle of timeouts) original.clearTimeout(handle)
      for (const handle of intervals) original.clearInterval(handle)
      timeouts.clear()
      intervals.clear()
    },
  }
}

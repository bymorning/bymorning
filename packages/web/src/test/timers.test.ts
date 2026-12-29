import { describe, expect, test } from "vitest"
import { trackTimers } from "./timers"

const sleep = (ms: number) => new Promise((resolve) => globalThis.setTimeout(resolve, ms))

function target() {
  return {
    setTimeout: globalThis.setTimeout,
    clearTimeout: globalThis.clearTimeout,
    setInterval: globalThis.setInterval,
    clearInterval: globalThis.clearInterval,
  }
}

describe("trackTimers", () => {
  test("runs timers until the file closes, then cancels the pending ones", async () => {
    const timers = target()
    const tracked = trackTimers(timers)
    const ran: string[] = []
    timers.setTimeout((name: string) => ran.push(name), 0, "early")
    timers.setTimeout(() => ran.push("late"), 30)
    await sleep(10)
    tracked.close()
    await sleep(40)
    expect(ran).toEqual(["early"])
  })

  test("drops a timer scheduled after the file closes", async () => {
    const timers = target()
    trackTimers(timers).close()
    let ran = 0
    timers.setTimeout(() => ran++, 0)
    const interval = timers.setInterval(() => ran++, 2)
    await sleep(10)
    timers.clearInterval(interval)
    expect(ran).toBe(0)
  })

  test("stops an interval when the file closes", async () => {
    const timers = target()
    const tracked = trackTimers(timers)
    let ticks = 0
    timers.setInterval(() => ticks++, 5)
    await sleep(20)
    tracked.close()
    const seen = ticks
    await sleep(20)
    expect(seen).toBeGreaterThan(0)
    expect(ticks).toBe(seen)
  })

  test("cancels the pending timers, so none keeps the worker alive", () => {
    const cancelled: unknown[] = []
    const timers = {
      ...target(),
      clearTimeout: (handle?: Parameters<typeof clearTimeout>[0]) => {
        cancelled.push(handle)
        globalThis.clearTimeout(handle)
      },
      clearInterval: (handle?: Parameters<typeof clearInterval>[0]) => {
        cancelled.push(handle)
        globalThis.clearInterval(handle)
      },
    }
    const tracked = trackTimers(timers)
    const timeout = timers.setTimeout(() => {}, 60_000)
    const interval = timers.setInterval(() => {}, 60_000)
    tracked.close()
    expect(cancelled).toEqual([timeout, interval])
  })

  test("still clears a timer the code cancels itself", async () => {
    const timers = target()
    trackTimers(timers)
    let ran = false
    timers.clearTimeout(timers.setTimeout(() => (ran = true), 0))
    await sleep(10)
    expect(ran).toBe(false)
  })
})

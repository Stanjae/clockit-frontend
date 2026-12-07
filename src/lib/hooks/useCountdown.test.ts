import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import useCountdown from './useCountdown'

describe('useCountdown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'))
    localStorage.clear()
  })

  afterEach(() => {
    vi.useRealTimers()
    localStorage.clear()
  })

  it('starts with the default duration and expires', () => {
    const { result } = renderHook(() => useCountdown())
    expect(result.current.isRunning).toBe(false)

    act(() => result.current.startCountdown())
    expect(result.current.secondsRemaining).toBe(45)
    expect(localStorage.getItem('clockit-countdown')).not.toBeNull()

    act(() => vi.advanceTimersByTime(45_000))
    expect(result.current.secondsRemaining).toBe(0)
    expect(result.current.isRunning).toBe(false)
    expect(localStorage.getItem('clockit-countdown')).toBeNull()
  })

  it('restores a custom countdown after a refresh', () => {
    const options = { storageKey: 'verification', defaultSeconds: 30 }
    const first = renderHook(() => useCountdown(options))
    act(() => first.result.current.startCountdown(20))
    first.unmount()

    vi.advanceTimersByTime(7_000)
    const restored = renderHook(() => useCountdown(options))
    expect(restored.result.current.secondsRemaining).toBe(13)

    act(() => restored.result.current.resetCountdown())
    expect(restored.result.current.secondsRemaining).toBe(0)
    expect(localStorage.getItem('verification')).toBeNull()

    act(() => restored.result.current.startCountdown())
    expect(restored.result.current.secondsRemaining).toBe(30)
  })

  it('responds to countdown changes from another tab', () => {
    const { result } = renderHook(() =>
      useCountdown({ storageKey: 'verification' }),
    )
    const expiry = String(Date.now() + 10_000)

    act(() => {
      localStorage.setItem('verification', expiry)
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: 'verification',
          newValue: expiry,
          storageArea: localStorage,
        }),
      )
    })

    expect(result.current.secondsRemaining).toBe(10)
    expect(result.current.isRunning).toBe(true)
  })
})

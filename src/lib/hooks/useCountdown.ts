import { useEffect, useState } from 'react'

type CountdownOptions = {
  storageKey?: string
  defaultSeconds?: number
}

const readExpiry = (storageKey: string) => {
  if (typeof window === 'undefined') return null

  const value = window.localStorage.getItem(storageKey)
  const expiry = value === null ? NaN : Number(value)
  return Number.isFinite(expiry) && expiry > Date.now() ? expiry : null
}

const useCountdown = ({
  storageKey = 'clockit-countdown',
  defaultSeconds = 45,
}: CountdownOptions = {}) => {
  const [expiresAt, setExpiresAt] = useState<number | null>(() =>
    readExpiry(storageKey),
  )
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    setExpiresAt(readExpiry(storageKey))
    setNow(Date.now())

    const handleStorage = (event: StorageEvent) => {
      if (
        event.storageArea === window.localStorage &&
        (event.key === storageKey || event.key === null)
      ) {
        setExpiresAt(readExpiry(storageKey))
        setNow(Date.now())
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [storageKey])

  useEffect(() => {
    if (expiresAt === null) return

    const interval = window.setInterval(() => {
      const currentTime = Date.now()
      setNow(currentTime)
      if (currentTime >= expiresAt) {
        if (window.localStorage.getItem(storageKey) === String(expiresAt)) {
          window.localStorage.removeItem(storageKey)
        }
        setExpiresAt(null)
      }
    }, 1000)

    return () => window.clearInterval(interval)
  }, [expiresAt, storageKey])

  const startCountdown = (seconds = defaultSeconds) => {
    const currentTime = Date.now()
    const duration = Number.isFinite(seconds) ? Math.max(0, seconds) : 0
    const expiry = currentTime + duration * 1000

    if (duration === 0) {
      window.localStorage.removeItem(storageKey)
      setExpiresAt(null)
    } else {
      window.localStorage.setItem(storageKey, String(expiry))
      setExpiresAt(expiry)
    }
    setNow(currentTime)
  }

  const resetCountdown = () => {
    window.localStorage.removeItem(storageKey)
    setExpiresAt(null)
  }

  const secondsRemaining =
    expiresAt === null ? 0 : Math.max(0, Math.ceil((expiresAt - now) / 1000))

  return {
    secondsRemaining,
    isRunning: secondsRemaining > 0,
    startCountdown,
    resetCountdown,
  }
}

export default useCountdown

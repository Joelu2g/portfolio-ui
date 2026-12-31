import { useCallback, useEffect, useRef, useState } from 'react'

export function useCopyToClipboard(resetDelayMs = 2000) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const copy = useCallback(
    async (value: string) => {
      if (!value) {
        return
      }
      try {
        await navigator.clipboard.writeText(value)
        setCopied(true)
        if (timeoutRef.current !== null) {
          window.clearTimeout(timeoutRef.current)
        }
        timeoutRef.current = window.setTimeout(() => {
          setCopied(false)
          timeoutRef.current = null
        }, resetDelayMs)
      } catch {
        setCopied(false)
      }
    },
    [resetDelayMs],
  )

  return { copied, copy }
}

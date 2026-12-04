'use client'

import { useEffect, useState } from 'react'
import { START_DATE } from '@/lib/weekend'

function daysUntil(target: string) {
  const diff = new Date(target).getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / 86_400_000))
}

export function Countdown() {
  const [days, setDays] = useState<number | null>(null)

  useEffect(() => {
    setDays(daysUntil(START_DATE))
    const id = setInterval(() => setDays(daysUntil(START_DATE)), 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="tabular-nums" aria-live="polite">
      {days === null ? '—' : days}
    </span>
  )
}

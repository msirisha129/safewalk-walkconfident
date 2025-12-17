"use client"

import { useState, useEffect } from "react"

export function NotificationBadge({ count, message }: { count: number; message: string }) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  if (!isVisible) return null

  return (
    <div className="fixed top-4 right-4 z-50 animate-fade-in">
      <div className="bg-primary text-primary-foreground px-6 py-3 rounded-full shadow-lg flex items-center gap-3 max-w-md">
        <span className="text-xl">🔔</span>
        <span className="font-medium">{message}</span>
        {count > 0 && (
          <span className="bg-primary-foreground text-primary rounded-full px-2.5 py-0.5 text-sm font-bold">
            {count}
          </span>
        )}
      </div>
    </div>
  )
}

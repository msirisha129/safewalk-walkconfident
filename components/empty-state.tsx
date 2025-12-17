"use client"

import type React from "react"

export function EmptyState({
  icon,
  title,
  description,
  action,
}: { icon: string; title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-foreground/60 mb-6 max-w-sm">{description}</p>
      {action && <div>{action}</div>}
    </div>
  )
}

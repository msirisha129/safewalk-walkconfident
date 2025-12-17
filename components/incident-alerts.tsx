"use client"

import { useState, useEffect } from "react"
import { AlertTriangle } from "lucide-react"
import { onIncidentAlert } from "@/lib/socket-client"

interface Alert {
  location: string
  severity: string
  description: string
  timestamp: string
}

export function IncidentAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([])

  useEffect(() => {
    const unsubscribe = onIncidentAlert((alert) => {
      setAlerts((prev) => [alert, ...prev].slice(0, 5))
    })

    return () => unsubscribe?.()
  }, [])

  if (alerts.length === 0) {
    return (
      <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-center">
        <p className="text-sm text-foreground/70">No recent incidents reported</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-foreground flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-orange-500" />
        Recent Incident Alerts
      </h3>
      {alerts.map((alert, index) => (
        <div
          key={index}
          className={`p-3 rounded-lg border ${
            alert.severity === "high" ? "bg-red-500/10 border-red-500/30" : "bg-yellow-500/10 border-yellow-500/30"
          }`}
        >
          <p className="text-sm font-semibold text-foreground">{alert.description}</p>
          <p className="text-xs text-foreground/60">Severity: {alert.severity}</p>
        </div>
      ))}
    </div>
  )
}

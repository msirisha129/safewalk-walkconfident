"use client"

import { useEffect, useState } from "react"
import { zonesStorage, reportsStorage } from "@/lib/local-storage"

export function IncidentMap() {
  const [zones, setZones] = useState<any[]>([])
  const [reports, setReports] = useState<any[]>([])

  useEffect(() => {
    setZones(zonesStorage.getAll())
    setReports(reportsStorage.getAll())
  }, [])

  const getSafetyColor = (status: string) => {
    switch (status) {
      case "safe":
        return "bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-700"
      case "caution":
        return "bg-yellow-100 dark:bg-yellow-900 border-yellow-300 dark:border-yellow-700"
      case "unsafe":
        return "bg-red-100 dark:bg-red-900 border-red-300 dark:border-red-700"
      default:
        return "bg-gray-100 dark:bg-gray-900"
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {zones.map((zone) => (
          <div key={zone.id} className={`p-4 rounded-lg border-2 ${getSafetyColor(zone.status)}`}>
            <h3 className="font-semibold text-foreground">{zone.name}</h3>
            <p className="text-sm text-muted-foreground">
              Status: {zone.status.charAt(0).toUpperCase() + zone.status.slice(1)}
            </p>
            <p className="text-xs text-muted-foreground">Incidents: {zone.incidentCount}</p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h3 className="font-semibold text-lg mb-3">Recent Activity</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {reports.slice(0, 5).map((report) => (
            <div key={report.id} className="p-3 bg-card rounded-lg border">
              <p className="text-sm font-medium">{report.title}</p>
              <p className="text-xs text-muted-foreground">👤 {report.userId?.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

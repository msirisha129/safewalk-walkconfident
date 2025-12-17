"use client"

import { useEffect, useState } from "react"
import { authStorage, reportsStorage, zonesStorage, contactsStorage } from "@/lib/local-storage"

export function AnalyticsDashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    safeZones: 0,
    cautionZones: 0,
    emergencyContacts: 0,
    activeToday: 0,
  })

  useEffect(() => {
    const user = authStorage.getUser()
    if (user) {
      const reports = reportsStorage.getAll()
      const zones = zonesStorage.getAll()
      const contacts = contactsStorage.getAll()

      setStats({
        totalReports: reports.length,
        safeZones: zones.filter((z: any) => z.status === "safe").length,
        cautionZones: zones.filter((z: any) => z.status === "caution").length,
        emergencyContacts: contacts.length,
        activeToday: Math.floor(Math.random() * 100) + 20,
      })
    }
  }, [])

  const StatCard = ({ label, value, icon }: any) => (
    <div className="p-4 bg-card rounded-lg border hover:border-primary transition-colors">
      <div className="text-2xl mb-2">{icon}</div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-2xl font-bold text-primary">{value}</p>
    </div>
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <StatCard label="Community Reports" value={stats.totalReports} icon="📋" />
      <StatCard label="Safe Zones" value={stats.safeZones} icon="🟢" />
      <StatCard label="Caution Areas" value={stats.cautionZones} icon="🟡" />
      <StatCard label="Emergency Contacts" value={stats.emergencyContacts} icon="📞" />
    </div>
  )
}

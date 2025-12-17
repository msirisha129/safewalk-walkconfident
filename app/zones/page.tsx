"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { zonesStorage, authStorage } from "@/lib/local-storage"
import { ThemeToggle } from "@/components/theme-toggle"
import { IncidentMap } from "@/components/incident-map"

export default function ZonesPage() {
  const [zones, setZones] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedZone, setSelectedZone] = useState(null)
  const [latitude, setLatitude] = useState("")
  const [longitude, setLongitude] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    fetchZones()
  }, [])

  const fetchZones = () => {
    try {
      setLoading(false)
      const data = zonesStorage.getAll()
      setZones(data)
    } catch (err) {
      setError("Failed to load safety zones")
    }
  }

  const handleReportIncident = (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    const user = authStorage.getUser()
    if (!user) {
      setError("Please login to report incidents")
      return
    }

    if (!latitude || !longitude) {
      setError("Please provide both latitude and longitude")
      return
    }

    const lat = Number.parseFloat(latitude)
    const lng = Number.parseFloat(longitude)

    if (isNaN(lat) || isNaN(lng)) {
      setError("Latitude and Longitude must be valid numbers")
      return
    }

    if (lat < -90 || lat > 90) {
      setError("Latitude must be between -90 and 90")
      return
    }

    if (lng < -180 || lng > 180) {
      setError("Longitude must be between -180 and 180")
      return
    }

    try {
      zonesStorage.addIncident(lat, lng)
      setSuccess(`Incident reported at coordinates (${lat}, ${lng})`)
      setLatitude("")
      setLongitude("")
      fetchZones()
    } catch (err) {
      setError("Failed to report incident: " + err.message)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-lg">📍</div>
            <span className="font-bold text-lg text-foreground">SafeWalk</span>
          </Link>
          <ThemeToggle />
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 animate-fade-in"
        >
          ← Back to Home
        </Link>

        <div className="bg-card rounded-xl border border-border p-8 mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl">🗺️</div>
            <h1 className="text-3xl font-bold text-foreground">Safety Zones Map</h1>
          </div>
          <p className="text-foreground/70 mb-8">
            Check real-time safety information for your area. Green zones are safe, yellow zones have minor concerns,
            and red zones are flagged as unsafe.
          </p>

          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive animate-fade-in">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-700 animate-fade-in">
              {success}
            </div>
          )}

          <div className="mb-8 p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg border border-primary/20">
            <IncidentMap />
          </div>

          <div className="mb-8 p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg border border-primary/20">
            <h3 className="font-semibold text-foreground mb-4">Report an Incident</h3>
            <p className="text-sm text-foreground/60 mb-4">
              Enter GPS coordinates. Examples: Latitude: 40.7128, Longitude: -74.0060
            </p>
            <form className="space-y-4" onSubmit={handleReportIncident}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-foreground/70 mb-2 block">Latitude (-90 to 90)</label>
                  <input
                    type="number"
                    step="0.0001"
                    placeholder="40.7128"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
                <div>
                  <label className="text-sm text-foreground/70 mb-2 block">Longitude (-180 to 180)</label>
                  <input
                    type="number"
                    step="0.0001"
                    placeholder="-74.0060"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>
              </div>
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 rounded-lg transform hover:scale-105 transition-transform"
              >
                Report Incident
              </Button>
            </form>
          </div>

          <h2 className="font-semibold text-foreground mb-4">
            Active Safety Zones ({zones.filter((z) => !z.type).length})
          </h2>
          {zones.filter((z) => !z.type).length === 0 ? (
            <div className="text-center py-8 text-foreground/50">No zones reported yet</div>
          ) : (
            <div className="space-y-4 mb-8">
              {zones
                .filter((z) => !z.type)
                .map((zone) => (
                  <div
                    key={zone.id}
                    className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 cursor-pointer transition-all transform hover:scale-105 hover:shadow-lg"
                    onClick={() => setSelectedZone(zone)}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{zone.name}</h3>
                        <p className="text-sm text-foreground/60">Incidents: {zone.incidentCount}</p>
                      </div>
                      <div
                        className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${
                          zone.status === "safe"
                            ? "bg-green-500"
                            : zone.status === "caution"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                      >
                        {zone.status.toUpperCase()}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-foreground">Safe Zone</span>
              </div>
              <p className="text-foreground/70 text-sm">No recent incidents reported</p>
            </div>
            <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-foreground">Caution Zone</span>
              </div>
              <p className="text-foreground/70 text-sm">Minor concerns in area</p>
            </div>
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-foreground">Unsafe Zone</span>
              </div>
              <p className="text-foreground/70 text-sm">Recent incidents reported</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

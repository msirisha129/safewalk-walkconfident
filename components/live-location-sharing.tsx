"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Navigation } from "lucide-react"
import { shareLocation } from "@/lib/socket-client"

export function LiveLocationSharing() {
  const [isSharing, setIsSharing] = useState(false)
  const [location, setLocation] = useState(null)
  const [error, setError] = useState("")
  const userId = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "{}")?.id : null

  const startLocationShare = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported")
      return
    }

    setIsSharing(true)

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setLocation({ latitude, longitude })

        if (userId) {
          shareLocation(userId, latitude, longitude)
        }
      },
      (err) => {
        setError("Failed to get location: " + err.message)
        setIsSharing(false)
      },
    )

    return () => navigator.geolocation.clearWatch(watchId)
  }

  const stopLocationShare = () => {
    setIsSharing(false)
    setLocation(null)
  }

  return (
    <div className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg border border-primary/20">
      <div className="flex items-center gap-3 mb-3">
        <Navigation className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-foreground">Live Location Sharing</h3>
      </div>

      {error && (
        <div className="mb-3 p-2 bg-destructive/10 border border-destructive/30 rounded text-sm text-destructive">
          {error}
        </div>
      )}

      {location && (
        <div className="mb-3 p-2 bg-background rounded text-sm text-foreground/70">
          <p>Lat: {location.latitude.toFixed(4)}</p>
          <p>Lon: {location.longitude.toFixed(4)}</p>
        </div>
      )}

      <Button
        onClick={isSharing ? stopLocationShare : startLocationShare}
        size="sm"
        className={isSharing ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90"}
      >
        {isSharing ? "Stop Sharing" : "Start Sharing Location"}
      </Button>
    </div>
  )
}

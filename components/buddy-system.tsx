"use client"

import { useState, useEffect } from "react"
import { locationStorage, contactsStorage } from "@/lib/local-storage"

export function BuddySystem() {
  const [buddies, setBuddies] = useState<any[]>([])
  const [isTracking, setIsTracking] = useState(false)

  useEffect(() => {
    const contacts = contactsStorage.getAll()
    setBuddies(contacts)
  }, [])

  const startTracking = () => {
    setIsTracking(true)

    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition((position) => {
        locationStorage.updateLocation(position.coords.latitude, position.coords.longitude)
      })

      return () => {
        navigator.geolocation.clearWatch(watchId)
        setIsTracking(false)
      }
    }
  }

  const stopTracking = () => {
    setIsTracking(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={startTracking}
          disabled={isTracking}
          className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
        >
          {isTracking ? "🔴 Tracking" : "▶ Start Tracking"}
        </button>
        <button
          onClick={stopTracking}
          disabled={!isTracking}
          className="flex-1 px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 disabled:opacity-50"
        >
          Stop
        </button>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold">Your Buddies</h3>
        {buddies.length > 0 ? (
          buddies.map((buddy) => (
            <div key={buddy.id} className="p-3 bg-card rounded-lg border flex justify-between items-center">
              <div>
                <p className="font-medium">{buddy.name}</p>
                <p className="text-sm text-muted-foreground">{buddy.phone}</p>
              </div>
              <div className="text-2xl">{isTracking ? "🟢" : "⚪"}</div>
            </div>
          ))
        ) : (
          <p className="text-sm text-muted-foreground">No buddies added yet</p>
        )}
      </div>
    </div>
  )
}

"use client"

export const offlineStorage = {
  // Cache user session data for offline access
  cacheSession: (userData: any) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "safewalk_offline_session",
        JSON.stringify({
          ...userData,
          cachedAt: new Date().toISOString(),
        }),
      )
    }
  },

  // Get cached session for offline
  getOfflineSession: () => {
    if (typeof window !== "undefined") {
      const cached = localStorage.getItem("safewalk_offline_session")
      return cached ? JSON.parse(cached) : null
    }
    return null
  },

  // Check if user is online
  isOnline: () => {
    if (typeof window !== "undefined") {
      return navigator.onLine
    }
    return true
  },

  // Cache emergency contacts for offline access
  cacheEmergencyContacts: (contacts: any[]) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "safewalk_emergency_cache",
        JSON.stringify({
          contacts,
          cachedAt: new Date().toISOString(),
        }),
      )
    }
  },

  // Get cached emergency contacts
  getCachedEmergencyContacts: () => {
    if (typeof window !== "undefined") {
      const cached = localStorage.getItem("safewalk_emergency_cache")
      return cached ? JSON.parse(cached).contacts : []
    }
    return []
  },
}

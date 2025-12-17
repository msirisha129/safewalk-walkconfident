"use client"

// Authentication
export const authStorage = {
  saveUser: (user: any) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("safewalk_user", JSON.stringify(user))
    }
  },
  getUser: () => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("safewalk_user")
      return user ? JSON.parse(user) : null
    }
    return null
  },
  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("safewalk_user")
    }
  },
  isLoggedIn: () => {
    if (typeof window !== "undefined") {
      return !!localStorage.getItem("safewalk_user")
    }
    return false
  },
}

// Emergency Contacts
export const contactsStorage = {
  getAll: () => {
    if (typeof window !== "undefined") {
      const contacts = localStorage.getItem("safewalk_contacts")
      return contacts ? JSON.parse(contacts) : []
    }
    return []
  },
  add: (contact: any) => {
    if (typeof window !== "undefined") {
      const contacts = contactsStorage.getAll()
      const newContact = { ...contact, id: Date.now().toString() }
      contacts.push(newContact)
      localStorage.setItem("safewalk_contacts", JSON.stringify(contacts))
      return newContact
    }
  },
  delete: (id: string) => {
    if (typeof window !== "undefined") {
      const contacts = contactsStorage.getAll()
      const filtered = contacts.filter((c: any) => c.id !== id)
      localStorage.setItem("safewalk_contacts", JSON.stringify(filtered))
    }
  },
}

// Safety Zones
export const zonesStorage = {
  getAll: () => {
    if (typeof window !== "undefined") {
      const zones = localStorage.getItem("safewalk_zones")
      return zones ? JSON.parse(zones) : getDefaultZones()
    }
    return getDefaultZones()
  },
  addIncident: (latitude: number, longitude: number) => {
    if (typeof window !== "undefined") {
      const zones = zonesStorage.getAll()
      const newIncident = {
        id: Date.now().toString(),
        lat: latitude,
        lng: longitude,
        timestamp: new Date().toISOString(),
      }
      zones.push({ ...newIncident, type: "incident" })
      localStorage.setItem("safewalk_zones", JSON.stringify(zones))
    }
  },
}

// Community Reports
export const reportsStorage = {
  getAll: () => {
    if (typeof window !== "undefined") {
      const reports = localStorage.getItem("safewalk_reports")
      return reports ? JSON.parse(reports) : getDefaultReports()
    }
    return getDefaultReports()
  },
  add: (report: any) => {
    if (typeof window !== "undefined") {
      const reports = reportsStorage.getAll()
      const newReport = {
        ...report,
        id: Date.now().toString(),
        upvotes: 0,
        createdAt: new Date().toISOString(),
      }
      reports.push(newReport)
      localStorage.setItem("safewalk_reports", JSON.stringify(reports))
      return newReport
    }
  },
  upvote: (id: string) => {
    if (typeof window !== "undefined") {
      const reports = reportsStorage.getAll()
      const updated = reports.map((r: any) => (r.id === id ? { ...r, upvotes: (r.upvotes || 0) + 1 } : r))
      localStorage.setItem("safewalk_reports", JSON.stringify(updated))
      return updated.find((r: any) => r.id === id)
    }
  },
}

// Location Sharing
export const locationStorage = {
  getSharedLocations: () => {
    if (typeof window !== "undefined") {
      const locations = localStorage.getItem("safewalk_locations")
      return locations ? JSON.parse(locations) : []
    }
    return []
  },
  updateLocation: (latitude: number, longitude: number) => {
    if (typeof window !== "undefined") {
      const user = authStorage.getUser()
      if (user) {
        const locations = locationStorage.getSharedLocations()
        const updated = locations.filter((l: any) => l.userId !== user.id)
        updated.push({
          userId: user.id,
          userName: user.name,
          lat: latitude,
          lng: longitude,
          timestamp: new Date().toISOString(),
        })
        localStorage.setItem("safewalk_locations", JSON.stringify(updated))
      }
    }
  },
}

function getDefaultZones() {
  return [
    { id: "1", name: "Downtown District", status: "safe", incidentCount: 0, lat: 40.7128, lng: -74.006 },
    { id: "2", name: "Park Avenue", status: "caution", incidentCount: 2, lat: 40.7282, lng: -73.9942 },
    { id: "3", name: "Riverside Area", status: "safe", incidentCount: 0, lat: 40.7489, lng: -73.968 },
  ]
}

function getDefaultReports() {
  return [
    {
      id: "1",
      title: "Street Lighting Issue",
      description: "Poor lighting on Main Street needs improvement for safety",
      severity: "high",
      category: "infrastructure",
      userId: { name: "Sarah M." },
      upvotes: 24,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "2",
      title: "Safe Route Tip",
      description: "The path through Central Park is well-lit and patrolled during evenings",
      severity: "low",
      category: "tip",
      userId: { name: "Emma L." },
      upvotes: 18,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    },
  ]
}

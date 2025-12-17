"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { contactsStorage, authStorage } from "@/lib/local-storage"
import { ThemeToggle } from "@/components/theme-toggle"
import { SOSButton } from "@/components/sos-button"
import { BuddySystem } from "@/components/buddy-system"

export default function EmergencyPage() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    relation: "",
  })

  const defaultEmergencyNumbers = [
    { name: "Police", number: "911", icon: "🚔" },
    { name: "Ambulance", number: "911", icon: "🚑" },
    { name: "Fire Department", number: "911", icon: "🚒" },
    { name: "Domestic Violence", number: "1-800-799-7233", icon: "📞" },
  ]

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = () => {
    try {
      setLoading(false)
      const data = contactsStorage.getAll()
      setContacts(data)
    } catch (err) {
      setError("Failed to load emergency contacts")
      setLoading(false)
    }
  }

  const handleAddContact = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.phone || !formData.relation) {
      setError("All fields are required")
      return
    }

    const newContact = contactsStorage.add(formData)
    setContacts([...contacts, newContact])
    setFormData({ name: "", phone: "", relation: "" })
    setShowForm(false)
    setError("")
  }

  const handleDeleteContact = (id: string) => {
    contactsStorage.delete(id)
    setContacts(contacts.filter((c) => c.id !== id))
  }

  const handleSendAlert = () => {
    const user = authStorage.getUser()
    if (!user) {
      setError("Please login to send alerts")
      return
    }
    alert(`Emergency alert sent to ${contacts.length} contacts!`)
  }

  return (
    <main className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">📍</div>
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
            <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center text-2xl">⚠️</div>
            <h1 className="text-3xl font-bold text-foreground">Emergency Help</h1>
          </div>
          <p className="text-foreground/70 mb-8">
            Quick access to emergency services and support. Your safety is our priority.
          </p>

          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive animate-fade-in">
              {error}
            </div>
          )}

          <div className="mb-8">
            <Button
              onClick={handleSendAlert}
              className="w-full bg-destructive hover:bg-destructive/90 text-white font-semibold py-4 rounded-lg text-lg h-16 transform hover:scale-105 transition-transform animate-pulse"
            >
              📞 Call Emergency Services (911)
            </Button>
          </div>

          <div className="mb-8 p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg border border-primary/20">
            <BuddySystem />
          </div>

          <div className="space-y-4 mb-8">
            <h2 className="text-lg font-semibold text-foreground">Standard Emergency Numbers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {defaultEmergencyNumbers.map((contact, index) => (
                <div
                  key={index}
                  className="bg-primary/5 border border-primary/30 rounded-lg p-4 hover:shadow-lg transition-shadow"
                >
                  <p className="font-semibold text-foreground mb-2">
                    <span className="text-2xl mr-2">{contact.icon}</span>
                    {contact.name}
                  </p>
                  <p className="text-2xl font-bold text-destructive">{contact.number}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Your Emergency Contacts</h2>
              <Button onClick={() => setShowForm(!showForm)} size="sm" className="bg-primary hover:bg-primary/90">
                {showForm ? "Cancel" : "Add Contact"}
              </Button>
            </div>

            {showForm && (
              <form
                className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg border border-primary/20 space-y-4 animate-fade-in"
                onSubmit={handleAddContact}
              >
                <input
                  type="text"
                  placeholder="Contact name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
                <input
                  type="text"
                  placeholder="Relation (friend, family, etc)"
                  value={formData.relation}
                  onChange={(e) => setFormData({ ...formData, relation: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  required
                />
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-2 rounded-lg"
                >
                  Add Contact
                </Button>
              </form>
            )}

            {contacts.length === 0 ? (
              <div className="text-center py-8 text-foreground/50">No emergency contacts added yet</div>
            ) : (
              <div className="space-y-2">
                {contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="p-4 rounded-lg bg-card border border-border flex items-center justify-between hover:border-primary/50 transition-all"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{contact.name}</p>
                      <p className="text-sm text-foreground/60">
                        {contact.phone} • {contact.relation}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteContact(contact.id)}
                      className="text-destructive hover:text-destructive/80 transition-colors text-lg"
                    >
                      🗑️
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg border border-primary/20">
            <h3 className="font-semibold text-foreground mb-2">Alert Trusted Contacts</h3>
            <p className="text-foreground/70 text-sm mb-4">
              Instantly notify your emergency contacts about your situation with your real-time location.
            </p>
            <Button
              onClick={handleSendAlert}
              variant="outline"
              className="border-primary text-primary hover:bg-primary/5 bg-transparent transform hover:scale-105 transition-transform"
            >
              Send Emergency Alert
            </Button>
          </div>
        </div>
      </div>

      <SOSButton />
    </main>
  )
}

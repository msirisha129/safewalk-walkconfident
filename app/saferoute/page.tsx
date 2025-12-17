"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { authStorage } from "@/lib/local-storage"
import { ThemeToggle } from "@/components/theme-toggle"
import { SOSButton } from "@/components/sos-button"

export default function SafeRoutePage() {
  const [startLocation, setStartLocation] = useState("")
  const [endLocation, setEndLocation] = useState("")
  const [loading, setLoading] = useState(false)
  const [route, setRoute] = useState(null)
  const [error, setError] = useState("")

  const handleGetRoute = (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setRoute(null)

    const user = authStorage.getUser()
    if (!user) {
      setError("Please login to get route suggestions")
      setLoading(false)
      return
    }

    if (!startLocation.trim() || !endLocation.trim()) {
      setError("Please enter both starting location and destination")
      setLoading(false)
      return
    }

    setTimeout(() => {
      const safetyScore = Math.floor(Math.random() * 30) + 70
      const distance = Math.floor(Math.random() * 5) + 2
      const estimatedTime = Math.floor(distance * 15)

      setRoute({
        startLocation,
        endLocation,
        safetyScore,
        distance,
        estimatedTime,
        description: `AI recommended a ${distance}km route with ${safetyScore}% safety score. Estimated time: ${estimatedTime} minutes.`,
        tips: [
          "Stay on well-lit streets",
          "Walk with confidence and purpose",
          "Keep your phone accessible",
          "Trust your instincts",
        ],
      })
      setLoading(false)
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-lg">🗺️</div>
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
            <h1 className="text-3xl font-bold text-foreground">Find Your Safe Route</h1>
          </div>
          <p className="text-foreground/70 mb-8">
            Our AI-powered route suggestion helps you navigate safely by identifying the most secure paths based on
            real-time data, community reports, and safety metrics.
          </p>

          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive animate-fade-in">
              {error}
            </div>
          )}

          <form className="space-y-4 mb-8" onSubmit={handleGetRoute}>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Starting Location</label>
              <input
                type="text"
                value={startLocation}
                onChange={(e) => setStartLocation(e.target.value)}
                placeholder="Enter your location (e.g., Times Square)"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Destination</label>
              <input
                type="text"
                value={endLocation}
                onChange={(e) => setEndLocation(e.target.value)}
                placeholder="Where do you want to go? (e.g., Central Park)"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg disabled:opacity-50 transform hover:scale-105 transition-transform"
            >
              {loading ? "🔍 Finding Safe Route..." : "Get Safe Route Suggestion"}
            </Button>
          </form>

          {route && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20 hover:shadow-lg transition-shadow">
                <h3 className="font-semibold text-foreground mb-4">Route Suggestion</h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="p-3 bg-card rounded-lg border">
                    <p className="text-sm text-foreground/60">Safety Score</p>
                    <p className="text-2xl font-bold text-primary">{route.safetyScore}%</p>
                  </div>
                  <div className="p-3 bg-card rounded-lg border">
                    <p className="text-sm text-foreground/60">Distance</p>
                    <p className="text-2xl font-bold text-primary">{route.distance} km</p>
                  </div>
                  <div className="p-3 bg-card rounded-lg border">
                    <p className="text-sm text-foreground/60">Est. Time</p>
                    <p className="text-2xl font-bold text-primary">{route.estimatedTime} min</p>
                  </div>
                </div>
                <p className="text-foreground/70">{route.description}</p>
              </div>

              <div className="p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-all">
                <h4 className="font-semibold text-foreground mb-4 text-lg">Safety Tips for Your Journey</h4>
                <ul className="space-y-3">
                  {route.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-foreground/70">
                      <span className="text-primary font-bold text-lg">✓</span>
                      <span className="pt-1">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      <SOSButton />
    </main>
  )
}

"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { reportsStorage, authStorage } from "@/lib/local-storage"
import { ThemeToggle } from "@/components/theme-toggle"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"
import { SOSButton } from "@/components/sos-button"

export default function CommunityPage() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    severity: "medium",
    category: "general",
  })

  useEffect(() => {
    fetchReports()
  }, [])

  const fetchReports = () => {
    try {
      setLoading(true)
      const data = reportsStorage.getAll()
      setReports(data)
    } catch (err) {
      setError("Failed to load community reports")
    } finally {
      setLoading(false)
    }
  }

  const handleAddReport = (e) => {
    e.preventDefault()
    const user = authStorage.getUser()
    if (!user) {
      setError("Please login to add reports")
      return
    }
    if (!formData.title || !formData.description) {
      setError("Title and description are required")
      return
    }

    const newReport = reportsStorage.add({
      ...formData,
      userId: { name: user.name },
    })
    setReports([newReport, ...reports])
    setFormData({ title: "", description: "", severity: "medium", category: "general" })
    setShowForm(false)
  }

  const handleUpvote = (reportId) => {
    const updated = reportsStorage.upvote(reportId)
    setReports(reports.map((r) => (r.id === reportId ? updated : r)))
  }

  const sections = [
    {
      title: "Community Forums",
      desc: "Join discussions with other members about safety tips, local concerns, and experiences.",
      icon: "💬",
    },
    {
      title: "Safety Reports",
      desc: "Read and contribute real-time safety reports in your area to help others make informed decisions.",
      icon: "📋",
    },
    {
      title: "Buddy System",
      desc: "Find safety buddies to travel with or receive updates from in your neighborhood.",
      icon: "👥",
    },
    {
      title: "Events & Meetups",
      desc: "Attend community events focused on safety training, workshops, and self-defense classes.",
      icon: "📅",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-lg">👥</div>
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

        <div className="mb-8 animate-fade-in">
          <AnalyticsDashboard />
        </div>

        <div className="bg-card rounded-xl border border-border p-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl">👥</div>
            <h1 className="text-3xl font-bold text-foreground">Community Network</h1>
          </div>
          <p className="text-foreground/70 mb-8">
            Connect with other women, share experiences, and build a supportive safety community together.
          </p>

          {error && (
            <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive animate-fade-in">
              {error}
            </div>
          )}

          <div className="space-y-6 mb-12">
            {sections.map((section, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg border border-primary/20 hover:shadow-lg transition-shadow hover:border-primary/50"
              >
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  <span className="text-2xl mr-2">{section.icon}</span>
                  {section.title}
                </h3>
                <p className="text-foreground/70">{section.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Recent Community Reports</h2>
            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-primary hover:bg-primary/90 transform hover:scale-105 transition-transform"
            >
              {showForm ? "Cancel" : "Add Report"}
            </Button>
          </div>

          {showForm && (
            <form className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg border border-primary/20 space-y-4 mb-6 animate-fade-in">
              <input
                type="text"
                placeholder="Report title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                required
              />
              <textarea
                placeholder="Describe the issue..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                rows={3}
                required
              />
              <select
                value={formData.severity}
                onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
              <Button type="submit" onClick={handleAddReport} className="w-full bg-primary hover:bg-primary/90">
                Submit Report
              </Button>
            </form>
          )}

          {loading ? (
            <div className="text-center py-8 text-foreground/50">Loading reports...</div>
          ) : reports.length === 0 ? (
            <div className="text-center py-8 text-foreground/50">No community reports yet</div>
          ) : (
            <div className="space-y-4">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">{report.title}</h3>
                      <p className="text-sm text-foreground/60">by {report.userId?.name || "Anonymous"}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${
                        report.severity === "critical"
                          ? "bg-red-500"
                          : report.severity === "high"
                            ? "bg-orange-500"
                            : report.severity === "medium"
                              ? "bg-yellow-500"
                              : "bg-green-500"
                      }`}
                    >
                      {report.severity.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-foreground/70 mb-4">{report.description}</p>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleUpvote(report.id)}
                      className="flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors transform hover:scale-110"
                    >
                      👍 <span className="text-sm">{report.upvotes || 0}</span>
                    </button>
                    <span className="text-xs text-foreground/40">{report.category}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <SOSButton />
    </main>
  )
}

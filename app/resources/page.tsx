"use client"

import Link from "next/link"
import { useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { SOSButton } from "@/components/sos-button"

export default function ResourcesPage() {
  const [expandedId, setExpandedId] = useState(null)

  const resources = [
    {
      id: 1,
      title: "Personal Safety Tips",
      icon: "🚶",
      description: "Essential tips for staying safe while traveling alone at night",
      content: [
        "Stay aware of your surroundings at all times",
        "Trust your instincts - if something feels wrong, it probably is",
        "Keep your phone charged and accessible",
        "Let someone know your location and expected arrival time",
        "Avoid wearing headphones or being distracted",
        "Walk confidently and purposefully",
        "Use well-lit, populated routes",
        "Keep valuable items secure and out of sight",
      ],
    },
    {
      id: 2,
      title: "Self-Defense Guide",
      icon: "💪",
      description: "Basic self-defense techniques and how to practice safely",
      content: [
        "Practice awareness of your body and space",
        "Learn basic stance and balance techniques",
        "Understand targeting vulnerable areas",
        "Practice verbal de-escalation",
        "Take a certified self-defense class",
        "Learn proper technique to prevent injury",
        "Practice regularly to build confidence",
        "Remember: escape and alert authorities is always the priority",
      ],
    },
    {
      id: 3,
      title: "Emergency Preparedness",
      icon: "🆘",
      description: "How to prepare for emergencies and create a safety plan",
      content: [
        "Create an emergency contact list",
        "Memorize important phone numbers",
        "Know the location of nearby police and medical facilities",
        "Have a code word with trusted contacts",
        "Plan multiple routes home",
        "Keep emergency supplies accessible",
        "Take a first aid course",
        "Document your health information",
      ],
    },
    {
      id: 4,
      title: "Communication Strategies",
      icon: "📞",
      description: "How to effectively communicate with emergency services",
      content: [
        "Stay calm and speak clearly when calling 911",
        "Provide your exact location first",
        "Describe what's happening concisely",
        "Answer dispatcher questions",
        "Follow dispatcher instructions",
        "Don't hang up until told to",
        "Know your address and nearby landmarks",
        "Have emergency contact information ready",
      ],
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-lg">📚</div>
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

        <div className="bg-card rounded-xl border border-border p-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl">📚</div>
            <h1 className="text-3xl font-bold text-foreground">Safety Resources</h1>
          </div>
          <p className="text-foreground/70 mb-12">
            Comprehensive guides and resources to help you stay safe and prepared.
          </p>

          <div className="space-y-4">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="rounded-lg border border-border bg-card hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <button
                  onClick={() => setExpandedId(expandedId === resource.id ? null : resource.id)}
                  className="w-full p-6 text-left hover:bg-background/50 transition-colors"
                >
                  <h3 className="font-semibold text-lg text-foreground mb-1 flex items-center gap-3">
                    <span className="text-2xl">{resource.icon}</span>
                    {resource.title}
                  </h3>
                  <p className="text-foreground/70 text-sm">{resource.description}</p>
                </button>

                {expandedId === resource.id && (
                  <div className="px-6 pb-6 border-t border-border bg-background/30 animate-fade-in">
                    <ul className="space-y-3 mt-4">
                      {resource.content.map((item, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="text-primary font-semibold mt-1">•</span>
                          <span className="text-foreground/80">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <SOSButton />
    </main>
  )
}

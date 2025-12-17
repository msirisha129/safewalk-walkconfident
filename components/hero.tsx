"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary to-background overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-8 inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 animate-fade-in">
          <span className="text-primary font-semibold text-sm">🛡️ Your Safety is Our Priority</span>
        </div>

        <h1
          className="text-5xl sm:text-6xl font-bold text-foreground mb-6 leading-tight text-balance animate-fade-in"
          style={{ animationDelay: "0.1s" }}
        >
          Stay Safe, Walk <span className="text-primary">Confident</span>
        </h1>

        <p
          className="text-xl text-foreground/70 mb-12 max-w-2xl mx-auto leading-relaxed text-pretty animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Real-time safety alerts, AI-powered route suggestions, and emergency support designed specifically for women
          navigating the night.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          <Link href="/saferoute">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-8 w-full transform hover:scale-105 transition-transform duration-200"
            >
              Start SafeWalk
            </Button>
          </Link>
          <Link href="/zones">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/5 font-semibold rounded-full px-8 bg-transparent w-full transform hover:scale-105 transition-transform duration-200"
            >
              Check Safety Zone
            </Button>
          </Link>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20">
          {[
            {
              icon: "🚨",
              title: "Real-Time Alerts",
              desc: "Get instant notifications about unsafe zones in your area",
              delay: "0.4s",
            },
            {
              icon: "🗺️",
              title: "Smart Routes",
              desc: "AI suggests the safest paths based on real-time data",
              delay: "0.5s",
            },
            {
              icon: "🛡️",
              title: "Emergency Ready",
              desc: "One-tap access to emergency contacts and support",
              delay: "0.6s",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: item.delay }}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-xl group-hover:bg-primary/20 transition-colors">
                {item.icon}
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
              <p className="text-foreground/60 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

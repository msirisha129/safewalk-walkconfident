"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function EmergencySection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-destructive/10 to-primary/5 border-y border-border">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-destructive/10 rounded-full border border-destructive/30 mb-4">
            <span className="text-destructive font-semibold text-sm flex items-center justify-center gap-2">
              ⚠️ Emergency Help
            </span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">In an Emergency? We're Here for You</h2>
          <p className="text-lg text-foreground/70">
            Immediate access to help, 24/7 support, and rapid response network
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <Link href="/emergency" className="w-full">
            <Button
              size="lg"
              className="bg-destructive hover:bg-destructive/90 text-white font-semibold rounded-lg h-16 text-lg flex items-center justify-center gap-2 w-full transform hover:scale-105 transition-transform"
            >
              📞 Emergency Help
            </Button>
          </Link>
          <Link href="/emergency" className="w-full">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg h-16 text-lg flex items-center justify-center gap-2 w-full transform hover:scale-105 transition-transform"
            >
              📢 Alert Trusted Contacts
            </Button>
          </Link>
        </div>

        <div
          className="p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-shadow animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          <p className="text-foreground/70 text-center leading-relaxed">
            <span className="font-semibold text-foreground">24/7 Support Available:</span> Your safety is never on hold.
            Our emergency line connects you directly to local services and our support team whenever you need us.
          </p>
        </div>
      </div>
    </section>
  )
}

"use client"

import Link from "next/link"

export function Features() {
  const features = [
    {
      icon: "📍",
      title: "Unsafe Zone Alerts",
      description:
        "Receive real-time notifications about areas with reported safety concerns. Stay informed about your surroundings.",
      href: "/zones",
    },
    {
      icon: "📍",
      title: "Live Location Sharing",
      description: "Share your location with trusted contacts. They can track your journey and you stay connected.",
      href: "/saferoute",
    },
    {
      icon: "📞",
      title: "Emergency Contacts",
      description:
        "Quick access to emergency services, local police, and personal emergency contacts. Help is seconds away.",
      href: "/emergency",
    },
    {
      icon: "📚",
      title: "Safety Tips & Resources",
      description: "Comprehensive guides on personal safety, self-defense techniques, and emergency preparedness.",
      href: "/resources",
    },
    {
      icon: "👥",
      title: "Community Network",
      description: "Connect with other women, share experiences, and build a supportive safety community.",
      href: "/community",
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Everything You Need to Stay <span className="text-primary">Safe</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Comprehensive safety features designed with women in mind
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            return (
              <Link key={index} href={feature.href}>
                <div
                  className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-pointer h-full animate-fade-in"
                  style={{ animationDelay: `${0.1 * index}s` }}
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors text-2xl group-hover:scale-110">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/60 leading-relaxed group-hover:text-foreground/80 transition-colors">
                    {feature.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

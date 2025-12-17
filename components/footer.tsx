"use client"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-lg">🛡️</div>
              <span className="font-bold text-lg text-foreground">SafeWalk</span>
            </div>
            <p className="text-foreground/60 text-sm">Empowering women with safety tools and community support.</p>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h4 className="font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-2">
              {["Features", "Safety Tips", "Community", "Resources"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h4 className="font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-2">
              {["Help Center", "Blog", "Privacy Policy", "Terms"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors">
                <span>📞</span>
                <span>1-800-SAFE-911</span>
              </li>
              <li className="flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors">
                <span>📧</span>
                <span>support@safewalk.app</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-foreground/60 text-sm">© 2025 SafeWalk. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            {["Twitter", "Instagram", "Facebook"].map((social) => (
              <a key={social} href="#" className="text-foreground/60 hover:text-primary transition-colors text-sm">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

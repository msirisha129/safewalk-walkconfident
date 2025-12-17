"use client"

import type React from "react"
import { useState, useEffect } from "react"
import "./globals.css"

// <CHANGE> Adding client-side dark mode provider
function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("safewalk_theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    setIsDark(saved ? saved === "dark" : prefersDark)
  }, [])

  useEffect(() => {
    if (mounted) {
      const html = document.documentElement
      if (isDark) {
        html.classList.add("dark")
        localStorage.setItem("safewalk_theme", "dark")
      } else {
        html.classList.remove("dark")
        localStorage.setItem("safewalk_theme", "light")
      }
    }
  }, [isDark, mounted])

  if (!mounted) return <>{children}</>

  return (
    <div className="theme-provider" data-theme-toggle={() => setIsDark(!isDark)}>
      {children}
    </div>
  )
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>
}

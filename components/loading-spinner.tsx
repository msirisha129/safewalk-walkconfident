"use client"

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/50 rounded-full animate-spin"></div>
        <div className="absolute inset-2 bg-background rounded-full"></div>
      </div>
    </div>
  )
}

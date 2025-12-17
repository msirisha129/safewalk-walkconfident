"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { contactsStorage, authStorage } from "@/lib/local-storage"

export function SOSButton() {
  const [isActivated, setIsActivated] = useState(false)
  const [countdown, setCountdown] = useState(5)
  const router = useRouter()

  const handleSOS = () => {
    const user = authStorage.getUser()
    if (!user) {
      router.push("/login")
      return
    }

    if (!isActivated) {
      setIsActivated(true)
      setCountdown(5)

      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer)
            triggerEmergency()
            setIsActivated(false)
            return 5
          }
          return prev - 1
        })
      }, 1000)

      setTimeout(() => {
        if (isActivated) clearInterval(timer)
      }, 6000)
    } else {
      setIsActivated(false)
      setCountdown(5)
    }
  }

  const triggerEmergency = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const contacts = contactsStorage.getAll()
        if (contacts.length > 0) {
          const alert = {
            id: Date.now().toString(),
            userId: authStorage.getUser()?.id,
            userName: authStorage.getUser()?.name,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            timestamp: new Date().toISOString(),
            message: "EMERGENCY ALERT: I need help immediately!",
          }
          localStorage.setItem("safewalk_last_sos", JSON.stringify(alert))
          router.push("/emergency")
        }
      })
    }
  }

  return (
    <button
      onClick={handleSOS}
      className={`fixed bottom-6 right-6 z-50 rounded-full font-bold text-white transition-all transform hover:scale-110 ${
        isActivated ? "bg-red-600 w-20 h-20 text-lg animate-pulse" : "bg-red-500 w-16 h-16 text-sm hover:bg-red-600"
      }`}
      title="Emergency SOS - Press to activate"
    >
      {isActivated ? (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="text-xl">SOS</div>
          <div className="text-xs">{countdown}s</div>
        </div>
      ) : (
        "SOS"
      )}
    </button>
  )
}

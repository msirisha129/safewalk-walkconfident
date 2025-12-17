import io from "socket.io-client"

let socket = null

export const initSocket = () => {
  if (socket) return socket

  socket = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000", {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  })

  socket.on("connect", () => {
    console.log("Socket connected:", socket.id)
  })

  socket.on("disconnect", () => {
    console.log("Socket disconnected")
  })

  return socket
}

export const getSocket = () => {
  if (!socket) {
    return initSocket()
  }
  return socket
}

export const shareLocation = (userId, latitude, longitude) => {
  const socket = getSocket()
  socket.emit("share-location", { userId, latitude, longitude })
}

export const reportIncident = (location, severity, description) => {
  const socket = getSocket()
  socket.emit("report-incident", { location, severity, description })
}

export const onIncidentAlert = (callback) => {
  const socket = getSocket()
  socket.on("incident-alert", callback)
}

export const onLocationUpdate = (callback) => {
  const socket = getSocket()
  socket.on("user-location-update", callback)
}

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

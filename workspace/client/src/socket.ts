import { io, Socket } from 'socket.io-client'

// Create a singleton Socket.IO client instance to avoid multiple connections during HMR
let socketInstance: Socket | null = null

export function getSocket(): Socket {
  if (socketInstance) return socketInstance

  const serverUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001'
  socketInstance = io(serverUrl, {
    autoConnect: true,
    transports: ['websocket'],
  })

  return socketInstance
}

export type ChatMessage = {
  id: string
  username: string
  text: string
  timestamp: number
}

export type ServerToClientEvents = {
  'system:message': (payload: { text: string; timestamp: number }) => void
  'chat:message': (message: ChatMessage) => void
}

export type ClientToServerEvents = {
  'room:join': (payload: { room: string; username: string }) => void
  'chat:message': (payload: { room: string; username: string; text: string }) => void
}


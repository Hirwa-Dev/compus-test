import express from 'express'
import http from 'http'
import cors from 'cors'
import { Server } from 'socket.io'

const app = express()
app.use(cors())

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: '*',
  },
})

type ChatMessage = {
  id: string
  username: string
  text: string
  timestamp: number
}

io.on('connection', (socket) => {
  socket.on('room:join', ({ room, username }: { room: string; username: string }) => {
    socket.join(room)

    const joined: ChatMessage = {
      id: `${socket.id}-${Date.now()}`,
      username: 'system',
      text: `${username} joined ${room}`,
      timestamp: Date.now(),
    }

    io.to(room).emit('chat:message', joined)
  })

  socket.on(
    'chat:message',
    ({ room, username, text }: { room: string; username: string; text: string }) => {
      const message: ChatMessage = {
        id: `${socket.id}-${Date.now()}`,
        username,
        text,
        timestamp: Date.now(),
      }
      io.to(room).emit('chat:message', message)
    },
  )
})

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001
server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`)
})


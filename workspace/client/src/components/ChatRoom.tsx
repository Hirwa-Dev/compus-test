import { useEffect, useMemo, useRef, useState } from 'react'
import { getSocket, type ChatMessage } from '../socket'

type ChatRoomProps = {
  room: string
  username: string
  onLeave: () => void
}

export default function ChatRoom({ room, username, onLeave }: ChatRoomProps) {
  const socket = useMemo(() => getSocket(), [])
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    socket.emit('room:join', { room, username })

    function onChatMessage(message: ChatMessage) {
      setMessages((prev) => [...prev, message])
    }

    function onSystemMessage(payload: { text: string; timestamp: number }) {
      const sys: ChatMessage = {
        id: `sys-${payload.timestamp}`,
        username: 'system',
        text: payload.text,
        timestamp: payload.timestamp,
      }
      setMessages((prev) => [...prev, sys])
    }

    socket.on('chat:message', onChatMessage)
    socket.on('system:message', onSystemMessage)

    return () => {
      socket.off('chat:message', onChatMessage)
      socket.off('system:message', onSystemMessage)
    }
  }, [room, username, socket])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    socket.emit('chat:message', { room, username, text })
    setInput('')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', maxWidth: 900, margin: '0 auto' }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 12 }}>
        <div>
          <strong>Room:</strong> {room}
        </div>
        <div>
          <strong>User:</strong> {username}
        </div>
        <button onClick={onLeave}>Leave</button>
      </header>

      <main style={{ flex: 1, overflowY: 'auto', padding: 12, borderTop: '1px solid #444', borderBottom: '1px solid #444' }}>
        {messages.map((m) => (
          <div key={m.id} style={{ marginBottom: 8, opacity: m.username === 'system' ? 0.7 : 1 }}>
            <div style={{ fontSize: 12, color: '#888' }}>{new Date(m.timestamp).toLocaleTimeString()}</div>
            <div>
              <strong>{m.username}:</strong> {m.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </main>

      <form onSubmit={sendMessage} style={{ display: 'flex', gap: 8, padding: 12 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message"
          style={{ flex: 1 }}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}


import { useState } from 'react'

type JoinRoomProps = {
  onJoin: (room: string, username: string) => void
}

export default function JoinRoom({ onJoin }: JoinRoomProps) {
  const [room, setRoom] = useState('general')
  const [username, setUsername] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmedRoom = room.trim()
    const trimmedUsername = username.trim()
    if (!trimmedRoom || !trimmedUsername) return
    onJoin(trimmedRoom, trimmedUsername)
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 360 }}>
        <h1 style={{ margin: 0, textAlign: 'center' }}>Join a Chat Room</h1>
        <label>
          <div>Room</div>
          <input
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            placeholder="general"
            required
          />
        </label>
        <label>
          <div>Username</div>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="your name"
            required
          />
        </label>
        <button type="submit">Join</button>
      </form>
    </div>
  )
}


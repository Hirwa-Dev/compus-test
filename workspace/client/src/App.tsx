import { useState } from 'react'
import JoinRoom from './components/JoinRoom'
import ChatRoom from './components/ChatRoom'
import './index.css'

function App() {
  const [joined, setJoined] = useState<{ room: string; username: string } | null>(null)

  if (!joined) {
    return <JoinRoom onJoin={(room, username) => setJoined({ room, username })} />
  }

  return (
    <ChatRoom
      room={joined.room}
      username={joined.username}
      onLeave={() => setJoined(null)}
    />
  )
}

export default App

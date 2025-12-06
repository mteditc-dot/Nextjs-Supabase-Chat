
import { supabase } from '../lib/supabase'
import Chat from '../components/Chat'
import { useEffect, useState } from 'react'

export default function Home() {
  const [user, setUser] = useState(null)
  const [channel, setChannel] = useState(1)

  useEffect(() => {
    supabase.auth.getUser().then(r => setUser(r.data.user))
    supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user || null))
  }, [])

  if (!user) return <a href="/login">Login</a>

  return (
    <div style={{ padding: 20 }}>
      <h1>Realtime Chat</h1>
      <select value={channel} onChange={e=>setChannel(Number(e.target.value))}>
        <option value={1}>Public</option>
        <option value={2}>Random</option>
      </select>
      <Chat channel={channel}/>
    </div>
  )
}

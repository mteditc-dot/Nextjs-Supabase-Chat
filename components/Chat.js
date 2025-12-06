
import { supabase } from '../lib/supabase'
import { useEffect, useState } from 'react'

export default function Chat({ channel }) {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    load()
    const sub = supabase
      .channel('messages')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, payload => {
        load()
      })
      .subscribe()
    return () => supabase.removeChannel(sub)
  }, [channel])

  const load = async () => {
    let { data } = await supabase
      .from('messages')
      .select('*')
      .eq('channel_id', channel)
      .order('id', { ascending: true })
    setMessages(data || [])
  }

  const send = async () => {
    const user = (await supabase.auth.getUser()).data.user
    if (!user) return
    await supabase.from('messages').insert({
      message: text,
      user_id: user.id,
      channel_id: channel
    })
    setText('')
  }

  return (
    <div>
      <div style={{ height: 300, overflowY: 'auto', border: '1px solid #999', padding: 10 }}>
        {messages.map(m => <div key={m.id}>{m.message}</div>)}
      </div>
      <input value={text} onChange={e=>setText(e.target.value)} />
      <button onClick={send}>Kirim</button>
    </div>
  )
}


import { supabase } from '../lib/supabase'
import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithOtp({ email })
    if (!error) setSent(true)
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Login Magic Link</h1>
      {sent ? <p>Cek email kamu!</p> : (
        <>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email"/>
          <button onClick={signIn}>Login</button>
        </>
      )}
    </div>
  )
}

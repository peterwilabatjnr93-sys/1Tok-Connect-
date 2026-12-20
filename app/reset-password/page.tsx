'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function ResetPassword() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('Checking your secure reset link…')

  useEffect(() => {
    let active = true
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return
      if (error || !data.session) setMessage('This password reset link is invalid or expired. Return to 1Tok Connect and request another reset link.')
      else { setReady(true); setMessage('Choose a new password for your 1Tok Connect account.') }
    })
    return () => { active = false }
  }, [])

  async function save(e: React.FormEvent) {
    e.preventDefault()
    if (password.length < 8) { setMessage('Your new password must be at least 8 characters.'); return }
    if (password !== confirm) { setMessage('The passwords do not match.'); return }
    setBusy(true)
    const { error } = await supabase.auth.updateUser({ password })
    if (error) setMessage(error.message)
    else {
      setMessage('Your password has been changed. You can now log in.')
      await supabase.auth.signOut()
      setTimeout(() => router.replace('/'), 1200)
    }
    setBusy(false)
  }

  return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:24,background:'#f4f7fb',fontFamily:'Arial,sans-serif'}}>
    <form onSubmit={save} style={{maxWidth:440,width:'100%',padding:28,borderRadius:16,background:'#fff',boxShadow:'0 8px 32px rgba(20,40,80,.08)'}}>
      <h1 style={{color:'#1767c8',marginTop:0}}>1Tok Connect</h1>
      <h2>Reset your password</h2>
      <p role="status" style={{color:'#26364d',lineHeight:1.6}}>{message}</p>
      {ready && <>
        <input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password" style={{boxSizing:'border-box',width:'100%',padding:13,border:'1px solid #dce3ed',borderRadius:9,marginTop:10}}/>
        <input type="password" autoComplete="new-password" minLength={8} required value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Confirm new password" style={{boxSizing:'border-box',width:'100%',padding:13,border:'1px solid #dce3ed',borderRadius:9,marginTop:10}}/>
        <button disabled={busy} style={{width:'100%',padding:13,border:0,borderRadius:9,background:'#1767c8',color:'#fff',fontWeight:700,marginTop:14}}>{busy?'Saving…':'Save new password'}</button>
      </>}
      <a href="/" style={{display:'block',marginTop:18,color:'#1767c8',fontWeight:700}}>Return to 1Tok Connect</a>
    </form>
  </main>
}

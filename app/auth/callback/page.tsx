'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export default function AuthCallback() {
  const router = useRouter()
  const [message, setMessage] = useState('Confirming your email address…')

  useEffect(() => {
    let active = true

    async function confirm() {
      const params = new URLSearchParams(window.location.search)
      const code = params.get('code')
      const tokenHash = params.get('token_hash')
      const rawType = params.get('type') || new URLSearchParams(window.location.hash.replace(/^#/, '')).get('type')
      const type = rawType === 'signup' || rawType === 'email' || rawType === 'recovery' ? rawType : null
      const urlError = params.get('error_description') || params.get('error')

      if (urlError) {
        if (active) setMessage(urlError.replace(/\+/g, ' '))
        return
      }

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        if (error) {
          if (active) setMessage('Confirmation failed: ' + error.message + '. Please request a new confirmation email.')
          return
        }
      } else if (tokenHash && type) {
        const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
        if (error) {
          if (active) setMessage('Confirmation failed: ' + error.message + '. Please request a new confirmation email.')
          return
        }
      } else {
        // Supabase's implicit-flow links may already have been processed by the browser client.
        const { data, error } = await supabase.auth.getSession()
        if (error || !data.session) {
          if (active) setMessage('This confirmation link is incomplete or expired. Return to 1Tok Connect and request a new confirmation email.')
          return
        }
      }

      if (active) {
        setMessage(type === 'recovery' ? 'Password reset link verified. Opening password reset…' : 'Email confirmed successfully. Opening 1Tok Connect…')
        router.replace(type === 'recovery' ? '/reset-password' : '/')
      }
    }

    confirm().catch((error: unknown) => {
      if (active) setMessage(error instanceof Error ? error.message : 'We could not confirm this email. Please request a new confirmation email.')
    })

    return () => { active = false }
  }, [router])

  return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:24,background:'#f4f7fb',fontFamily:'Arial,sans-serif'}}>
    <section style={{maxWidth:440,width:'100%',padding:28,borderRadius:16,background:'#fff',boxShadow:'0 8px 32px rgba(20,40,80,.08)',textAlign:'center'}}>
      <h1 style={{color:'#1767c8',marginTop:0}}>1Tok Connect</h1>
      <p role="status" style={{color:'#26364d',lineHeight:1.6}}>{message}</p>
      <a href="/" style={{display:'inline-block',marginTop:14,color:'#1767c8',fontWeight:700}}>Return to 1Tok Connect</a>
    </section>
  </main>
}

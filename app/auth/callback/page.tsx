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
      const token_hash = params.get('token_hash')
      const rawType = params.get('type')
      const type = rawType === 'signup' || rawType === 'email' ? rawType : null
      const urlError = params.get('error_description') || params.get('error')

      if (urlError) {
        if (active) setMessage(decodeURIComponent(urlError.replace(/\+/g, ' ')))
        return
      }
      if (!token_hash || !type) {
        if (active) setMessage('This confirmation link is incomplete or expired. Return to 1Tok Connect and request a new confirmation email.')
        return
      }

      const { error } = await supabase.auth.verifyOtp({ token_hash, type })
      if (!active) return
      if (error) {
        setMessage(error.message + '. Return to 1Tok Connect and request a new confirmation email.')
        return
      }
      setMessage('Email confirmed successfully. Opening 1Tok Connect…')
      window.setTimeout(() => router.replace('/'), 900)
    }
    confirm().catch((error: any) => {
      if (active) setMessage(error?.message || 'We could not confirm this email. Please request a new confirmation email.')
    })
    return () => { active = false }
  }, [router])

  return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:24,background:'#f4f7fb',fontFamily:'Arial,sans-serif'}}>
    <section style={{maxWidth:440,width:'100%',padding:28,borderRadius:16,background:'#fff',boxShadow:'0 8px 32px rgba(20,40,80,.08)',textAlign:'center'}}>
      <h1 style={{color:'#1767c8',marginTop:0}}>1Tok Connect</h1>
      <p style={{color:'#26364d',lineHeight:1.6}}>{message}</p>
      <a href="/" style={{display:'inline-block',marginTop:14,color:'#1767c8',fontWeight:700}}>Return to 1Tok Connect</a>
    </section>
  </main>
}

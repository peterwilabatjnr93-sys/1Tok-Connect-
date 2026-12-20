'use client'
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

type Person = { id:string; display_name:string|null; username:string|null; country:string|null; avatar_url?:string|null; bio?:string|null }
type RequestRow = { id:string; sender_id:string; receiver_id:string; status:string; created_at:string }
const panel:React.CSSProperties={background:'#fff',border:'1px solid #e8edf4',borderRadius:14,padding:18,marginBottom:16}
const button:React.CSSProperties={border:0,borderRadius:8,padding:'9px 13px',background:'#1767c8',color:'#fff',fontWeight:700,cursor:'pointer',marginRight:8}
const secondary:React.CSSProperties={...button,background:'#edf3fb',color:'#27415f'}
export default function FriendsPage(){
 const [user,setUser]=useState<any>(null),[people,setPeople]=useState<Person[]>([]),[suggestions,setSuggestions]=useState<Person[]>([]),[requests,setRequests]=useState<RequestRow[]>([]),[friends,setFriends]=useState<Person[]>([]),[profiles,setProfiles]=useState<Record<string,Person>>({}),[term,setTerm]=useState(''),[message,setMessage]=useState(''),[busy,setBusy]=useState(false)
 const load=useCallback(async()=>{
  if(!supabase)return
  const {data:{user:u}}=await supabase.auth.getUser();setUser(u||null)
  if(!u){setRequests([]);setFriends([]);return}
  const {data:req,error}=await supabase.from('friend_requests').select('*').or('sender_id.eq.'+u.id+',receiver_id.eq.'+u.id).order('created_at',{ascending:false})
  if(error){setMessage(error.message);return}
  const rows=(req||[]) as RequestRow[];setRequests(rows)
  const excluded=new Set([u.id,...rows.flatMap(x=>[x.sender_id,x.receiver_id])]);
  const {data:ownProfile}=await supabase.from('profiles').select('country').eq('id',u.id).maybeSingle();
  const myCountry=(ownProfile?.country||'').toLowerCase();
  const {data:suggested}=await supabase.from('profiles').select('id,display_name,username,country,avatar_url,bio').neq('id',u.id).order('created_at',{ascending:false}).limit(40);
  const candidates=(suggested||[]).filter((p:any)=>!excluded.has(p.id)) as Person[];
  candidates.sort((a,b)=>Number(!!myCountry&&(b.country||'').toLowerCase()===myCountry)-Number(!!myCountry&&(a.country||'').toLowerCase()===myCountry));
  setSuggestions(candidates.slice(0,8));
  const ids=Array.from(new Set(rows.filter(x=>x.status==='accepted').flatMap(x=>[x.sender_id,x.receiver_id]).filter(id=>id!==u.id)))
  const incomingIds=rows.filter(x=>x.status==='pending'&&x.receiver_id===u.id).map(x=>x.sender_id)
  const allIds=Array.from(new Set([...ids,...incomingIds]))
  if(allIds.length){const {data:ps}=await supabase.from('profiles').select('id,display_name,username,country,avatar_url,bio').in('id',allIds);const map:Record<string,Person>={};(ps||[]).forEach((p:any)=>map[p.id]=p);setProfiles(map);setFriends(ids.map(id=>map[id]).filter(Boolean))}
  else {setProfiles({});setFriends([])}
 },[])
 useEffect(()=>{load()},[load])
 async function searchPeople(e:any){e.preventDefault();if(!supabase||!user){setMessage('Please log in first.');return}setBusy(true);const safe=term.trim().replace(/[,%()]/g,'');if(!safe){setPeople([]);setBusy(false);return}const {data,error}=await supabase.from('profiles').select('id,display_name,username,country,avatar_url,bio').or('display_name.ilike.%'+safe+'%,username.ilike.%'+safe+'%,country.ilike.%'+safe+'%').neq('id',user.id).limit(25);if(error)setMessage(error.message);else setPeople(data||[]);setBusy(false)}
 async function sendRequest(id:string){if(!supabase||!user)return;setBusy(true);const existing=requests.find(r=>(r.sender_id===user.id&&r.receiver_id===id)||(r.sender_id===id&&r.receiver_id===user.id));if(existing){setMessage(existing.status==='accepted'?'You are already friends.':existing.status==='pending'?'A request already exists.':'A previous request exists; ask them to send you one.');setBusy(false);return}const {error}=await supabase.from('friend_requests').insert({sender_id:user.id,receiver_id:id});setMessage(error?error.message:'Friend request sent.');await load();setBusy(false)}
 async function respond(id:string,status:'accepted'|'declined'){if(!supabase)return;const {error}=await supabase.from('friend_requests').update({status,updated_at:new Date().toISOString()}).eq('id',id);setMessage(error?error.message:status==='accepted'?'Friend request accepted.':'Friend request declined.');await load()}
 const incoming=requests.filter(r=>r.status==='pending'&&r.receiver_id===user?.id),outgoing=requests.filter(r=>r.status==='pending'&&r.sender_id===user?.id)
 const name=(id:string)=>profiles[id]?.display_name||profiles[id]?.username||'1Tok member'
 return <main style={{minHeight:'100vh',background:'#f5f7fb',color:'#1b2b45',fontFamily:'Arial,sans-serif',padding:'24px 14px'}}>
  <div style={{maxWidth:850,margin:'auto'}}>
   <Link href="/" style={{color:'#1767c8',textDecoration:'none',fontWeight:700}}>← Back to 1Tok Connect</Link>
   <header style={{margin:'22px 0'}}><div style={{color:'#1767c8',fontSize:12,fontWeight:700,letterSpacing:1}}>YOUR COMMUNITY</div><h1 style={{margin:'8px 0',fontSize:32}}>Friends</h1><p style={{color:'#718096'}}>Find people, send friend requests and grow your 1Tok community.</p></header>
   {!user?<section style={panel}><b>Please log in to use Friends.</b><p>Return to the home page and sign in, then open Friends again.</p><Link href="/" style={{color:'#1767c8'}}>Go to login</Link></section>:<>
    <section style={panel}><h2 style={{marginTop:0}}>Suggested for you</h2><p style={{color:'#718096',marginTop:-6}}>Discover people to connect with. Suggestions prioritise newer members and, when available, people from your country.</p>{suggestions.length===0?<p style={{color:'#8491a4'}}>No suggestions yet. Check back as more people join 1Tok.</p>:suggestions.map(p=><div key={p.id} style={{borderTop:'1px solid #edf1f6',padding:'13px 0',display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}><div style={{display:'flex',alignItems:'center',gap:10}}>{p.avatar_url?<img src={p.avatar_url} alt="Profile" style={{width:44,height:44,borderRadius:'50%',objectFit:'cover'}}/>:<div style={{width:44,height:44,borderRadius:'50%',background:'#e1edff',display:'grid',placeItems:'center',fontWeight:700,color:'#2466a8'}}>{(p.display_name||'1T')[0].toUpperCase()}</div>}<div><b>{p.display_name||'1Tok member'}</b><div style={{fontSize:12,color:'#8491a4',marginTop:4}}>@{p.username||'member'} · {p.country||'Global'}</div>{p.bio&&<div style={{fontSize:13,marginTop:5}}>{p.bio}</div>}<div style={{fontSize:11,color:'#1767c8',marginTop:5}}>Suggested member</div></div></div><button style={button} disabled={busy} onClick={()=>sendRequest(p.id)}>＋ Add friend</button></div>)}</section>
    <section style={panel}><h2 style={{marginTop:0}}>Find people</h2><form onSubmit={searchPeople} style={{display:'flex',gap:8,flexWrap:'wrap'}}><input value={term} onChange={e=>setTerm(e.target.value)} placeholder="Search by name, username or country" style={{flex:'1 1 240px',padding:12,border:'1px solid #dce4ef',borderRadius:8}}/><button disabled={busy} style={button}>{busy?'Please wait…':'Search'}</button></form>
     {people.map(p=>{const rel=requests.find(r=>(r.sender_id===user.id&&r.receiver_id===p.id)||(r.sender_id===p.id&&r.receiver_id===user.id));return <div key={p.id} style={{borderTop:'1px solid #edf1f6',padding:'13px 0',display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}><div style={{display:'flex',alignItems:'center',gap:10}}>{p.avatar_url?<img src={p.avatar_url} alt="Profile" style={{width:44,height:44,borderRadius:'50%',objectFit:'cover'}}/>:<div style={{width:44,height:44,borderRadius:'50%',background:'#e1edff',display:'grid',placeItems:'center',fontWeight:700,color:'#2466a8'}}>{(p.display_name||'1T')[0].toUpperCase()}</div>}<div><b>{p.display_name||'1Tok member'}</b><div style={{fontSize:12,color:'#8491a4',marginTop:4}}>@{p.username||'member'} · {p.country||'Global'}</div>{p.bio&&<div style={{fontSize:13,marginTop:5}}>{p.bio}</div>}</div></div>{rel?<span style={{fontSize:12,color:'#718096'}}>{rel.status==='accepted'?'Friends':rel.sender_id===user.id?'Request sent':'They requested you'}</span>:<button style={button} disabled={busy} onClick={()=>sendRequest(p.id)}>＋ Add friend</button>}</div>})}
    </section>
    <section style={panel}><h2 style={{marginTop:0}}>Friend requests {incoming.length>0&&<span style={{fontSize:13,color:'#1767c8'}}>({incoming.length} new)</span>}</h2>{incoming.length===0&&<p style={{color:'#8491a4'}}>No incoming requests right now.</p>}{incoming.map(r=><div key={r.id} style={{padding:'12px 0',borderTop:'1px solid #edf1f6',display:'flex',justifyContent:'space-between',alignItems:'center',gap:10}}><b>{name(r.sender_id)}</b><div><button style={button} onClick={()=>respond(r.id,'accepted')}>Accept</button><button style={secondary} onClick={()=>respond(r.id,'declined')}>Decline</button></div></div>)}</section>
    <section style={panel}><h2 style={{marginTop:0}}>Your friends ({friends.length})</h2>{friends.length===0?<p style={{color:'#8491a4'}}>Your accepted friends will appear here.</p>:friends.map(p=><div key={p.id} style={{padding:'10px 0',borderTop:'1px solid #edf1f6'}}><b>{p.display_name||'1Tok member'}</b><div style={{fontSize:12,color:'#8491a4'}}>@{p.username||'member'} · {p.country||'Global'}</div></div>)}</section>
    <section style={panel}><h2 style={{marginTop:0}}>Sent requests ({outgoing.length})</h2>{outgoing.length===0?<p style={{color:'#8491a4'}}>No pending sent requests.</p>:outgoing.map(r=><div key={r.id} style={{padding:'10px 0',borderTop:'1px solid #edf1f6'}}>{name(r.receiver_id)} · <span style={{color:'#8491a4'}}>Waiting for reply</span></div>)}</section>
   </>}
   {message&&<p role="status" style={{background:'#eaf2fc',padding:12,borderRadius:8,color:'#27415f'}}>{message}</p>}
  </div>
 </main>
}

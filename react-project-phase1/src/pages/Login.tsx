import { useState, FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase, backendConfigured } from '../lib/supabase'

export default function Login({ register = false }: { register?: boolean }) {
  const nav = useNavigate()
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [name, setName] = useState('')
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault(); setMsg('')
    if (!supabase) { setMsg('Backend not configured yet. See README.'); return }
    if (password.length < 8) { setMsg('Password must be at least 8 characters.'); return }
    setBusy(true)
    const res = register
      ? await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
      : await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (res.error) setMsg(res.error.message)
    else if (register && !res.data.session) setMsg('Check your email to confirm your account, then log in.')
    else nav('/dashboard')
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={submit} className="glass space-y-4 p-6">
        <h1 className="text-2xl text-gold">{register ? 'Create Account' : 'Customer Login'}</h1>
        {!backendConfigured && <p className="text-sm text-champagne">Backend not configured yet, so login is inactive.</p>}
        {register && <div><label className="label">Full name</label><input className="input" required value={name} onChange={e => setName(e.target.value)} /></div>}
        <div><label className="label">Email</label><input className="input" type="email" required value={email} onChange={e => setEmail(e.target.value)} /></div>
        <div><label className="label">Password</label><input className="input" type="password" required value={password} onChange={e => setPassword(e.target.value)} /></div>
        {msg && <p className="text-sm text-red-400">{msg}</p>}
        <button className="btn-gold w-full" disabled={busy}>{busy ? 'Please wait…' : register ? 'Register' : 'Login'}</button>
        <p className="text-center text-sm text-white/60">{register ? <>Have an account? <Link className="text-gold" to="/login">Login</Link></> : <>New here? <Link className="text-gold" to="/register">Register</Link></>}</p>
      </form>
    </div>
  )
}

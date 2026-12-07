import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

interface Booking { id: string; dog_name: string; boarding_type: string; check_in: string; check_out: string; total_days: number; estimated_amount: number | null; status: string; special_care: string | null }

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const [rows, setRows] = useState<Booking[] | null>(null)
  const [err, setErr] = useState('')

  useEffect(() => {
    supabase?.from('boarding_bookings').select('*').order('created_at', { ascending: false })
      .then(({ data, error }) => error ? setErr(error.message) : setRows(data as Booking[]))
  }, [])

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl text-gold">My Account</h1>
        <button className="btn-ghost !py-2" onClick={signOut}>Logout</button>
      </div>
      <p className="mt-1 text-sm text-white/60">{user?.email}</p>
      <h2 className="mt-8 text-lg text-champagne">My Boarding Bookings</h2>
      {err && <p className="text-red-400">{err}</p>}
      {rows === null && !err && <p className="mt-4 text-white/60">Loading…</p>}
      {rows?.length === 0 && <p className="glass mt-4 p-6 text-white/70">No boarding bookings yet.</p>}
      <div className="mt-4 grid gap-4">
        {rows?.map(b => (
          <div key={b.id} className="glass p-5 text-sm">
            <div className="flex justify-between"><b className="text-gold">{b.dog_name} · {b.boarding_type}</b><span className="rounded-full border border-gold/40 px-3 py-0.5 text-champagne">{b.status}</span></div>
            <p className="mt-2 text-white/70">{b.check_in} → {b.check_out} ({b.total_days} days)</p>
            <p className="text-white/70">Estimate: {b.estimated_amount == null ? 'Not configured' : `₹${b.estimated_amount}`}</p>
            {b.special_care && <p className="text-white/50">Special care: {b.special_care}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

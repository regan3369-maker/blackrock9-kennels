import { useMemo, useState, FormEvent } from 'react'
import { Snowflake, Wind } from 'lucide-react'
import { BOARDING_PRICES, waLink } from '../lib/config'
import { supabase, backendConfigured } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

type Type = 'AC' | 'Non-AC'
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`
const priceText = (t: Type) => BOARDING_PRICES[t] == null ? 'Price on request' : `${inr(BOARDING_PRICES[t]!)} / day`

const features: Record<Type, string[]> = {
  AC: ['Air-conditioned accommodation', 'Comfortable individual spaces', 'Clean and hygienic environment', 'Fresh drinking water', 'Feeding arrangements', 'Comfortable resting area', 'Daily care and monitoring'],
  'Non-AC': ['Spacious accommodation', 'Natural ventilation', 'Clean and hygienic environment', 'Comfortable resting spaces', 'Fresh drinking water', 'Feeding arrangements', 'Daily care and monitoring']
}

const empty = { name: '', phone: '', email: '', dog_name: '', breed: '', age: '', gender: 'Male', dogs: '1', type: 'AC' as Type, check_in: '', check_out: '', food: '', vaccination: '', special: '', message: '' }

export default function Boarding() {
  const { user } = useAuth()
  const [f, setF] = useState(empty)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [err, setErr] = useState('')
  const set = (k: keyof typeof empty) => (e: any) => setF({ ...f, [k]: e.target.value })

  const days = useMemo(() => {
    if (!f.check_in || !f.check_out) return 0
    const d = Math.round((+new Date(f.check_out) - +new Date(f.check_in)) / 86400000)
    return d > 0 ? d : 0
  }, [f.check_in, f.check_out])
  const unit = BOARDING_PRICES[f.type]
  const total = unit == null ? null : unit * days * Math.max(1, +f.dogs || 1)

  const validate = () => {
    if (!f.name.trim() || !f.dog_name.trim()) return 'Please enter your name and your dog’s name.'
    if (!/^[6-9]\d{9}$/.test(f.phone.replace(/\D/g, '').slice(-10))) return 'Enter a valid 10-digit mobile number.'
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) return 'Enter a valid email.'
    if (days <= 0) return 'Check-out must be after check-in.'
    return ''
  }

  const summary = `Boarding inquiry\nName: ${f.name}\nDog: ${f.dog_name} (${f.breed}, ${f.age}, ${f.gender}) x${f.dogs}\nType: ${f.type}\n${f.check_in} to ${f.check_out} (${days} days)\nVaccination: ${f.vaccination}\nFood: ${f.food}\nSpecial care: ${f.special}\n${f.message}`

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const v = validate(); if (v) { setErr(v); setState('error'); return }
    if (!supabase || !user) { setErr('Please log in to submit an inquiry, or use WhatsApp Booking.'); setState('error'); return }
    setState('sending'); setErr('')
    const { error } = await supabase.from('boarding_bookings').insert({
      user_id: user.id, customer_name: f.name, phone: f.phone, email: f.email || null,
      dog_name: f.dog_name, breed: f.breed, age: f.age, gender: f.gender, dog_count: +f.dogs || 1,
      boarding_type: f.type, check_in: f.check_in, check_out: f.check_out, total_days: days,
      estimated_amount: total, food_preferences: f.food, vaccination_details: f.vaccination,
      special_care: f.special, message: f.message
    })
    if (error) { setErr('Could not submit: ' + error.message); setState('error') } else { setState('sent'); setF(empty) }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-3xl text-gold sm:text-4xl">DOG BOARDING</h1>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {(['AC', 'Non-AC'] as Type[]).map(t => (
          <div key={t} className="glass p-6">
            <div className="flex items-center gap-3 text-champagne">{t === 'AC' ? <Snowflake /> : <Wind />}<h2 className="text-xl">{t === 'AC' ? 'AC' : 'Non-AC'} Dog Boarding</h2></div>
            {/* Add facility photo: public/boarding-ac.jpg / boarding-nonac.jpg */}
            <ul className="mt-4 space-y-1 text-sm text-white/80">{features[t].map(x => <li key={x}>• {x}</li>)}</ul>
            <p className="mt-4 text-gold">{priceText(t)}</p>
          </div>
        ))}
      </div>

      <div className="glass mt-10 overflow-x-auto p-4">
        <table className="w-full min-w-[480px] text-sm">
          <thead><tr className="text-left text-gold"><th className="p-2">Feature</th><th>AC</th><th>Non-AC</th></tr></thead>
          <tbody className="text-white/80">
            <tr><td className="p-2">Air conditioning</td><td>Yes</td><td>No</td></tr>
            <tr><td className="p-2">Ventilation</td><td>Climate controlled</td><td>Natural</td></tr>
            <tr><td className="p-2">Daily price</td><td>{priceText('AC')}</td><td>{priceText('Non-AC')}</td></tr>
            <tr><td className="p-2">Availability</td><td colSpan={2}>Confirmed by the kennel after you inquire</td></tr>
          </tbody>
        </table>
      </div>

      <form onSubmit={submit} className="glass mt-10 grid gap-4 p-6 sm:grid-cols-2">
        <h2 className="text-xl text-gold sm:col-span-2">Boarding Booking Inquiry</h2>
        {([['name', 'Customer name'], ['phone', 'Mobile number'], ['email', 'Email'], ['dog_name', 'Dog name'], ['breed', 'Breed'], ['age', 'Age']] as const).map(([k, l]) => (
          <div key={k}><label className="label">{l}</label><input className="input" value={f[k]} onChange={set(k)} type={k === 'email' ? 'email' : k === 'phone' ? 'tel' : 'text'} /></div>
        ))}
        <div><label className="label">Gender</label><select className="input" value={f.gender} onChange={set('gender')}><option>Male</option><option>Female</option></select></div>
        <div><label className="label">Number of dogs</label><input className="input" type="number" min={1} value={f.dogs} onChange={set('dogs')} /></div>
        <div><label className="label">Boarding type</label><select className="input" value={f.type} onChange={set('type')}><option value="AC">AC</option><option value="Non-AC">Non-AC</option></select></div>
        <div />
        <div><label className="label">Check-in</label><input className="input" type="date" value={f.check_in} onChange={set('check_in')} /></div>
        <div><label className="label">Check-out</label><input className="input" type="date" min={f.check_in} value={f.check_out} onChange={set('check_out')} /></div>
        <div><label className="label">Food preferences</label><input className="input" value={f.food} onChange={set('food')} /></div>
        <div><label className="label">Vaccination details</label><input className="input" value={f.vaccination} onChange={set('vaccination')} /></div>
        <div className="sm:col-span-2"><label className="label">Special care requirements</label><textarea className="input" rows={2} value={f.special} onChange={set('special')} /></div>
        <div className="sm:col-span-2"><label className="label">Additional message</label><textarea className="input" rows={3} value={f.message} onChange={set('message')} /></div>

        <div className="sm:col-span-2 rounded-xl border border-gold/30 p-4 text-sm">
          <p>Boarding days: <b className="text-gold">{days}</b></p>
          <p>Estimated total: <b className="text-gold">{total == null ? 'Price not configured yet' : inr(total)}</b></p>
        </div>
        <p className="text-xs text-white/50 sm:col-span-2">A booking inquiry is not a confirmed reservation until availability is verified and the kennel confirms it.</p>
        {state === 'error' && <p className="text-red-400 sm:col-span-2">{err}</p>}
        {state === 'sent' && <p className="text-champagne sm:col-span-2">Inquiry received. The kennel will contact you to confirm availability. Track status in <Link className="underline" to="/dashboard">My Account</Link>.</p>}
        {!backendConfigured && <p className="text-xs text-white/50 sm:col-span-2">Online submission is not active until Supabase is configured. WhatsApp Booking works now.</p>}
        <button className="btn-gold" disabled={state === 'sending' || !backendConfigured}>{state === 'sending' ? 'Sending…' : 'Submit Booking Inquiry'}</button>
        <a className="btn-ghost" target="_blank" rel="noreferrer" href={waLink(summary)}>WhatsApp Booking</a>
      </form>
    </div>
  )
}

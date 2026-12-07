import { Phone, MessageCircle } from 'lucide-react'
import { BRAND, waLink } from '../lib/config'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/20 bg-ink2 px-4 py-12 text-center">
      <img src="/logo.png" alt="Black Rock Kennel" className="mx-auto h-28 w-28" />
      <h3 className="mt-4 text-xl text-gold">{BRAND.name}</h3>
      <p className="tracking-[0.3em] text-champagne/70 text-sm">{BRAND.tagline}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a className="btn-ghost" href={`tel:+91${BRAND.phone}`}><Phone size={18} />{BRAND.phone}</a>
        <a className="btn-ghost" href={waLink('Hello Black Rock K9 Kennels')} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp</a>
      </div>
      <p className="mt-8 text-xs text-white/40">© {new Date().getFullYear()} {BRAND.name}</p>
    </footer>
  )
}

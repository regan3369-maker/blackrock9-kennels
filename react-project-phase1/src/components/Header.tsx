import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const links = [
  ['/', 'Home'], ['/about', 'About Us'], ['/dogs', 'Our Dogs'], ['/breeds', 'Breeds'],
  ['/puppies', 'Puppies'], ['/bloodlines', 'Bloodlines'], ['/boarding', 'Dog Boarding'],
  ['/services', 'Our Services'], ['/gallery', 'Gallery'], ['/contact', 'Contact']
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  const cls = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2 text-sm transition hover:text-champagne ${isActive ? 'text-gold' : 'text-white/80'}`
  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-ink/80 backdrop-blur-xl" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
        <Link to="/"><img src="/logo.png" alt="Black Rock Kennel" className="h-14 w-14" /></Link>
        <nav className="hidden items-center xl:flex">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{label}</NavLink>)}
          <Link to={user ? '/dashboard' : '/login'} className="btn-gold ml-3 !py-2 text-sm">{user ? 'My Account' : 'Customer Login'}</Link>
        </nav>
        <button className="xl:hidden text-gold" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="border-t border-gold/20 bg-ink2 px-4 pb-4 xl:hidden" onClick={() => setOpen(false)}>
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{label}</NavLink>)}
          <Link to={user ? '/dashboard' : '/login'} className="btn-gold mt-3 w-full">{user ? 'My Account' : 'Customer Login'}</Link>
        </nav>
      )}
    </header>
  )
}

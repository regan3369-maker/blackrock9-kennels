import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BRAND } from '../lib/config'

export default function Home() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4 text-center"
      style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(212,175,55,.18), #050505 65%)' }}>
      {/* Add a licensed German Shepherd photo as /public/hero.jpg and set it as backgroundImage above */}
      <div className="max-w-3xl">
        <motion.img src="/logo.png" alt="Black Rock Kennel" className="mx-auto h-56 w-56 sm:h-72 sm:w-72"
          initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} />
        <motion.h1 className="mt-6 text-3xl text-gold sm:text-5xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}>
          EXCELLENCE IN EVERY BLOODLINE
        </motion.h1>
        <p className="mt-2 tracking-[0.3em] text-champagne text-sm">{BRAND.tagline}</p>
        <p className="mt-4 text-white/70">Discover exceptional K9 companions, premium bloodlines and trusted kennel services.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Link to="/dogs" className="btn-gold">Explore Our Dogs</Link>
          <Link to="/puppies" className="btn-gold">View Puppies</Link>
          <Link to="/boarding" className="btn-ghost">Dog Boarding</Link>
          <Link to="/contact" className="btn-ghost">Contact Us</Link>
        </div>
      </div>
    </section>
  )
}

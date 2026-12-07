import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
      initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <motion.img src="/logo.png" alt="Black Rock Kennel" className="h-48 w-48 rounded-full"
        animate={{ scale: [0.92, 1.05, 0.92], filter: ['drop-shadow(0 0 8px #D4AF37)', 'drop-shadow(0 0 30px #F5D88B)', 'drop-shadow(0 0 8px #D4AF37)'] }}
        transition={{ duration: 2, repeat: Infinity }} />
    </motion.div>
  )
}
